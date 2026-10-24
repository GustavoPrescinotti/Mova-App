import { createHash, randomBytes } from 'node:crypto';
import { criarClassificador, criarEmbeddingPose, validarModeloPose } from '../../services/vision/classificador.js';

export function hashIdentidade(valor, salt) {
    return createHash('sha256').update(`${salt}:${valor}`).digest('hex');
}

export function validarRegistros(registros) {
    if (!Array.isArray(registros) || registros.length < 1) throw new Error('Dataset precisa de pelo menos um registro.');
    if (registros.length > 500000) throw new Error('Dataset excede 500.000 registros. Divida a coleta.');
    const exercicios = new Set();
    const sessoes = new Map();
    for (const [indice, registro] of registros.entries()) {
        if (!registro || registro.versao !== 1 || !Number.isFinite(registro.timestampMs) || registro.timestampMs < 0) {
            throw new Error(`Registro ${indice + 1}: versão ou timestamp inválido.`);
        }
        for (const chave of ['participanteId', 'sessaoId', 'exercicioId', 'classe']) {
            if (typeof registro[chave] !== 'string' || !registro[chave].trim() || registro[chave].length > 120) {
                throw new Error(`Registro ${indice + 1}: ${chave} precisa ser uma string de 1 a 120 caracteres.`);
            }
        }
        if (!Array.isArray(registro.landmarks) || registro.landmarks.length !== 33) {
            throw new Error(`Registro ${indice + 1}: landmarks precisa de 33 pontos (null se não detectado).`);
        }
        if (registro.worldLandmarks !== undefined && registro.worldLandmarks !== null
            && (!Array.isArray(registro.worldLandmarks) || registro.worldLandmarks.length !== 33)) {
            throw new Error(`Registro ${indice + 1}: worldLandmarks inválido.`);
        }
        const anterior = sessoes.get(registro.sessaoId);
        if (anterior && anterior !== registro.participanteId) {
            throw new Error('Cada sessaoId deve pertencer a um único participante. Gere identificadores únicos.');
        }
        sessoes.set(registro.sessaoId, registro.participanteId);
        exercicios.add(registro.exercicioId);
    }
    if (exercicios.size !== 1) throw new Error('Treine um modelo por exercício. Separe os arquivos por exercicioId.');
    return { exercicioId: [...exercicios][0], sessoes: sessoes.size };
}

export function dividirPorParticipante(registros, seed = 'mova-v1') {
    validarRegistros(registros);
    const participantes = [...new Set(registros.map((registro) => registro.participanteId))]
        .sort((a, b) => hashIdentidade(a, seed).localeCompare(hashIdentidade(b, seed)));
    if (participantes.length < 3) {
        throw new Error('Separe treino, validação e teste por participante: são necessárias pelo menos 3 pessoas.');
    }
    const quantidadeTeste = Math.max(1, Math.floor(participantes.length * 0.2));
    const quantidadeValidacao = Math.max(1, Math.floor(participantes.length * 0.2));
    const treino = new Set(participantes.slice(quantidadeTeste + quantidadeValidacao));
    const validacao = new Set(participantes.slice(quantidadeTeste, quantidadeTeste + quantidadeValidacao));
    const teste = new Set(participantes.slice(0, quantidadeTeste));
    return {
        treino: registros.filter((registro) => treino.has(registro.participanteId)),
        validacao: registros.filter((registro) => validacao.has(registro.participanteId)),
        teste: registros.filter((registro) => teste.has(registro.participanteId)),
        grupos: { treino: [...treino], validacao: [...validacao], teste: [...teste] },
    };
}

function pontosRegistro(registro, espaco) {
    if (espaco === 'imagem') return registro.landmarks;
    // World Landmarker pode omitir os scores; os scores 2D da MESMA amostra são usados.
    if (!Array.isArray(registro.worldLandmarks)) return null;
    return registro.worldLandmarks.map((ponto, indice) => ponto && ({
        ...ponto,
        visibility: ponto.visibility ?? ponto.visibilityScore
            ?? registro.landmarks[indice]?.visibility ?? registro.landmarks[indice]?.visibilityScore,
        presence: ponto.presence ?? ponto.presenceScore
            ?? registro.landmarks[indice]?.presence ?? registro.landmarks[indice]?.presenceScore
            ?? registro.landmarks[indice]?.visibility ?? registro.landmarks[indice]?.visibilityScore,
    }));
}

function amostrarDistribuido(registros, maximo) {
    // Round robin por pessoa e sessão evita que uma gravação longa domine os vizinhos.
    const grupos = new Map();
    for (const registro of registros) {
        const chave = `${registro.participanteId}\u0000${registro.sessaoId}`;
        if (!grupos.has(chave)) grupos.set(chave, []);
        grupos.get(chave).push(registro);
    }
    const filas = [...grupos.values()].map((grupo) => grupo.sort((a, b) => a.timestampMs - b.timestampMs));
    const resultado = [];
    let indice = 0;
    while (resultado.length < maximo && filas.some((fila) => indice < fila.length)) {
        for (const fila of filas) {
            if (indice < fila.length && resultado.length < maximo) resultado.push(fila[indice]);
        }
        indice += 1;
    }
    return resultado;
}

export function treinarModelo(registros, opcoes = {}) {
    const { exercicioId } = validarRegistros(registros);
    const divisao = dividirPorParticipante(registros, opcoes.seed);
    const { espaco = 'imagem', lado = 'bilateral', pares } = opcoes;
    const maximoPorClasse = opcoes.maximoPorClasse ?? 200;
    if (!Number.isInteger(maximoPorClasse) || maximoPorClasse < 1 || maximoPorClasse > 1000) {
        throw new Error('maximoPorClasse precisa ser inteiro entre 1 e 1.000.');
    }
    const classes = [...new Set(registros.map((registro) => registro.classe))].sort();
    const avisos = [];
    const amostras = [];
    const descartados = Object.create(null);
    const porClasse = Object.create(null);
    let paresResolvidos = pares;
    for (const classe of classes) {
        const candidatos = divisao.treino.filter((registro) => registro.classe === classe);
        if (candidatos.length === 0) throw new Error(`Classe ${classe} sem pessoa no treino. Colete essa classe em mais participantes.`);
        const validos = [];
        for (const registro of candidatos) {
            const pose = criarEmbeddingPose(pontosRegistro(registro, espaco), {
                espaco, lado, pares, visibilidadeMinima: opcoes.parametros?.visibilidadeMinima ?? 0.6,
            });
            if (!pose.valido) descartados[pose.motivo] = (descartados[pose.motivo] ?? 0) + 1;
            else validos.push({ ...registro, embedding: pose.embedding });
        }
        if (!validos.length) throw new Error(`Classe ${classe} sem poses visíveis e válidas no treino.`);
        const escolhidos = amostrarDistribuido(validos, maximoPorClasse);
        amostras.push(...escolhidos.map((registro) => ({ classe, embedding: registro.embedding })));
        porClasse[classe] = {
            registros: candidatos.length, validos: validos.length, amostras: escolhidos.length,
            participantes: new Set(validos.map((registro) => registro.participanteId)).size,
        };
        if (porClasse[classe].participantes < 3 || validos.length < 100) {
            avisos.push(`Classe ${classe}: coleta pequena (${porClasse[classe].participantes} pessoas; ${validos.length} poses válidas).`);
        }
    }
    const salt = randomBytes(16).toString('hex');
    const modelo = {
        tipo: 'mova-pose-knn', versao: 1, exercicioId, espaco, lado,
        ...(paresResolvidos ? { pares: paresResolvidos } : {}),
        parametros: {
            vizinhosFiltro: 30, vizinhosVoto: 10, visibilidadeMinima: 0.6,
            confiancaMinima: 0.7, margemMinima: 0.15, distanciaMaxima: 0.25,
            ...opcoes.parametros,
        },
        classes, amostras,
        metadados: {
            geradoEm: new Date().toISOString(), metodo: 'landmarks-torso-pairwise-knn-duas-etapas',
            finalidade: 'pesquisa-validacao-local', aprovadoClinicamente: false,
            escoresCalibrados: false, seed: opcoes.seed ?? 'mova-v1', porClasse, descartados,
            separacao: {
                estrategia: 'participante-todas-as-sessoes', salt,
                grupos: Object.fromEntries(Object.entries(divisao.grupos).map(([grupo, pessoas]) => [grupo, {
                    participantesHashes: pessoas.map((pessoa) => hashIdentidade(pessoa, salt)),
                    sessoesHashes: [...new Set(divisao[grupo].map((registro) => registro.sessaoId))]
                        .map((sessao) => hashIdentidade(sessao, salt)),
                    registros: divisao[grupo].length,
                }])),
            },
        },
    };
    const configValidada = validarModeloPose(modelo);
    paresResolvidos = configValidada.pares;
    modelo.pares = paresResolvidos;
    return {
        modelo,
        relatorio: {
            versao: 1, finalidade: 'avaliação de software, sem validação clínica', avisos,
            treino: { participantes: divisao.grupos.treino.length, amostras: amostras.length, porClasse, descartados },
            validacao: avaliarModelo(divisao.validacao, modelo),
            teste: avaliarModelo(divisao.teste, modelo),
            observacao: 'Parâmetros não são ajustados usando o teste. Ajuste na validação e preserve um teste final independente.',
        },
    };
}

export function verificarSeparacao(registros, modelo) {
    const separacao = modelo.metadados?.separacao;
    if (!separacao?.salt || !separacao.grupos?.treino?.participantesHashes
        || !separacao.grupos?.treino?.sessoesHashes) {
        throw new Error('Modelo sem metadados de separação. Gere-o pelo comando train para uma avaliação sem vazamento.');
    }
    const pessoasTreino = new Set(separacao.grupos.treino.participantesHashes);
    const sessoesTreino = new Set(separacao.grupos.treino.sessoesHashes);
    if (registros.some((registro) => pessoasTreino.has(hashIdentidade(registro.participanteId, separacao.salt))
        || sessoesTreino.has(hashIdentidade(registro.sessaoId, separacao.salt)))) {
        throw new Error('Avaliação recusada: pessoa ou sessão do treinamento aparece na avaliação. Use somente pessoas independentes.');
    }
}

export function avaliarModelo(registros, modelo) {
    const { exercicioId } = validarRegistros(registros);
    if (modelo.exercicioId !== exercicioId) throw new Error('Exercício do dataset não corresponde ao modelo.');
    verificarSeparacao(registros, modelo);
    const classificador = criarClassificador(modelo);
    const classes = [...new Set([...modelo.classes, ...registros.map((registro) => registro.classe)])];
    const colunas = [...classes, '__desconhecido__'];
    if (classes.includes('__desconhecido__')) throw new Error('Classe reservada: __desconhecido__.');
    const matrizConfusao = Object.fromEntries(classes.map((classe) => [classe,
        Object.fromEntries(colunas.map((coluna) => [coluna, 0])),
    ]));
    const motivosRejeicao = {};
    let corretos = 0;
    let aceitos = 0;
    for (const registro of registros) {
        const resultado = classificador.classificar(pontosRegistro(registro, modelo.espaco), {
            exercicioId, lado: modelo.lado, espaco: modelo.espaco,
        });
        matrizConfusao[registro.classe][resultado.classe ?? '__desconhecido__'] += 1;
        if (resultado.classe === registro.classe) corretos += 1;
        if (resultado.classe) aceitos += 1;
        else motivosRejeicao[resultado.motivo] = (motivosRejeicao[resultado.motivo] ?? 0) + 1;
    }
    const porClasse = Object.fromEntries(classes.map((classe) => {
        const suporte = Object.values(matrizConfusao[classe]).reduce((a, b) => a + b, 0);
        const tp = matrizConfusao[classe][classe];
        const fp = classes.filter((outra) => outra !== classe)
            .reduce((total, outra) => total + matrizConfusao[outra][classe], 0);
        const fn = suporte - tp;
        const tn = registros.length - tp - fp - fn;
        const precisao = tp + fp ? tp / (tp + fp) : null;
        const sensibilidade = suporte ? tp / suporte : null;
        return [classe, {
            suporte, verdadeirosPositivos: tp, falsosPositivos: fp, falsosNegativos: fn,
            precisao, sensibilidade, taxaFalsosPositivos: fp + tn ? fp / (fp + tn) : null,
            f1: precisao !== null && sensibilidade !== null && precisao + sensibilidade > 0
                ? 2 * precisao * sensibilidade / (precisao + sensibilidade) : 0,
        }];
    }));
    const recalls = Object.values(porClasse).map((valor) => valor.sensibilidade).filter((valor) => valor !== null);
    return {
        registros: registros.length, participantes: new Set(registros.map((registro) => registro.participanteId)).size,
        sessoes: new Set(registros.map((registro) => registro.sessaoId)).size,
        acuracia: corretos / registros.length,
        acuraciaBalanceada: recalls.reduce((a, b) => a + b, 0) / recalls.length,
        cobertura: aceitos / registros.length,
        acuraciaEntreAceitos: aceitos ? corretos / aceitos : null,
        rejeicoes: registros.length - aceitos, motivosRejeicao, porClasse,
        matrizConfusao, orientacaoMatriz: 'linhas=real; colunas=predito; desconhecido conta como erro/abstenção',
        limitacao: 'Métricas por quadro são correlacionadas; avalie também por pessoa, sessão e vídeo independente.',
    };
}

export function obterPontosRegistro(registro, espaco) {
    return pontosRegistro(registro, espaco);
}
