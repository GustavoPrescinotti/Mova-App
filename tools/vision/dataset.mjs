// Importa os módulos ou valores indicados: import { createHash, randomBytes } from 'node:crypto';
import { createHash, randomBytes } from 'node:crypto';
// Importa os módulos ou valores indicados: import { criarClassificador, criarEmbeddingPose, validarModeloPose } from '../../services/vision/cla
import { criarClassificador, criarEmbeddingPose, validarModeloPose } from '../../services/vision/classificador.js';

// Exporta a declaração ou valor indicado para uso em outros módulos: export function hashIdentidade(valor, salt) {
export function hashIdentidade(valor, salt) {
    // Devolve o resultado desta função: return createHash('sha256').update(`${salt}:${valor}`).digest('hex');
    return createHash('sha256').update(`${salt}:${valor}`).digest('hex');
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function validarRegistros(registros) {
export function validarRegistros(registros) {
    // Controla este caminho condicional: if (!Array.isArray(registros) || registros.length < 1) throw new Error('Dataset precisa de pelo menos um
    if (!Array.isArray(registros) || registros.length < 1) throw new Error('Dataset precisa de pelo menos um registro.');
    // Controla este caminho condicional: if (registros.length > 500000) throw new Error('Dataset excede 500.000 registros. Divida a coleta.');
    if (registros.length > 500000) throw new Error('Dataset excede 500.000 registros. Divida a coleta.');
    // Declara ou atualiza os dados usados por este trecho: const exercicios = new Set();
    const exercicios = new Set();
    // Declara ou atualiza os dados usados por este trecho: const sessoes = new Map();
    const sessoes = new Map();
    // Repete este bloco conforme a condição indicada: for (const [indice, registro] of registros.entries()) {
    for (const [indice, registro] of registros.entries()) {
        // Controla este caminho condicional: if (!registro || registro.versao !== 1 || !Number.isFinite(registro.timestampMs) || registro.timestampMs
        if (!registro || registro.versao !== 1 || !Number.isFinite(registro.timestampMs) || registro.timestampMs < 0) {
            // Sinaliza uma falha lançando este erro: throw new Error(`Registro ${indice + 1}: versão ou timestamp inválido.`);
            throw new Error(`Registro ${indice + 1}: versão ou timestamp inválido.`);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Repete este bloco conforme a condição indicada: for (const chave of ['participanteId', 'sessaoId', 'exercicioId', 'classe']) {
        for (const chave of ['participanteId', 'sessaoId', 'exercicioId', 'classe']) {
            // Controla este caminho condicional: if (typeof registro[chave] !== 'string' || !registro[chave].trim() || registro[chave].length > 120) {
            if (typeof registro[chave] !== 'string' || !registro[chave].trim() || registro[chave].length > 120) {
                // Sinaliza uma falha lançando este erro: throw new Error(`Registro ${indice + 1}: ${chave} precisa ser uma string de 1 a 120 caracteres.`);
                throw new Error(`Registro ${indice + 1}: ${chave} precisa ser uma string de 1 a 120 caracteres.`);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (!Array.isArray(registro.landmarks) || registro.landmarks.length !== 33) {
        if (!Array.isArray(registro.landmarks) || registro.landmarks.length !== 33) {
            // Sinaliza uma falha lançando este erro: throw new Error(`Registro ${indice + 1}: landmarks precisa de 33 pontos (null se não detectado).`);
            throw new Error(`Registro ${indice + 1}: landmarks precisa de 33 pontos (null se não detectado).`);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (registro.worldLandmarks !== undefined && registro.worldLandmarks !== null
        if (registro.worldLandmarks !== undefined && registro.worldLandmarks !== null
            // Continua a instrução iniciada nas linhas anteriores: && (!Array.isArray(registro.worldLandmarks) || registro.worldLandmarks.length !== 33)) {
            && (!Array.isArray(registro.worldLandmarks) || registro.worldLandmarks.length !== 33)) {
            // Sinaliza uma falha lançando este erro: throw new Error(`Registro ${indice + 1}: worldLandmarks inválido.`);
            throw new Error(`Registro ${indice + 1}: worldLandmarks inválido.`);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Declara ou atualiza os dados usados por este trecho: const anterior = sessoes.get(registro.sessaoId);
        const anterior = sessoes.get(registro.sessaoId);
        // Controla este caminho condicional: if (anterior && anterior !== registro.participanteId) {
        if (anterior && anterior !== registro.participanteId) {
            // Sinaliza uma falha lançando este erro: throw new Error('Cada sessaoId deve pertencer a um único participante. Gere identificadores únicos.'
            throw new Error('Cada sessaoId deve pertencer a um único participante. Gere identificadores únicos.');
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: sessoes.set(registro.sessaoId, registro.participanteId);
        sessoes.set(registro.sessaoId, registro.participanteId);
        // Continua a instrução iniciada nas linhas anteriores: exercicios.add(registro.exercicioId);
        exercicios.add(registro.exercicioId);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (exercicios.size !== 1) throw new Error('Treine um modelo por exercício. Separe os arquivos por exerci
    if (exercicios.size !== 1) throw new Error('Treine um modelo por exercício. Separe os arquivos por exercicioId.');
    // Devolve o resultado desta função: return { exercicioId: [...exercicios][0], sessoes: sessoes.size };
    return { exercicioId: [...exercicios][0], sessoes: sessoes.size };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function dividirPorParticipante(registros, seed = 'mova-v1') {
export function dividirPorParticipante(registros, seed = 'mova-v1') {
    // Continua a instrução iniciada nas linhas anteriores: validarRegistros(registros);
    validarRegistros(registros);
    // Declara ou atualiza os dados usados por este trecho: const participantes = [...new Set(registros.map((registro) => registro.participanteId))]
    const participantes = [...new Set(registros.map((registro) => registro.participanteId))]
        // Continua a instrução iniciada nas linhas anteriores: .sort((a, b) => hashIdentidade(a, seed).localeCompare(hashIdentidade(b, seed)));
        .sort((a, b) => hashIdentidade(a, seed).localeCompare(hashIdentidade(b, seed)));
    // Controla este caminho condicional: if (participantes.length < 3) {
    if (participantes.length < 3) {
        // Sinaliza uma falha lançando este erro: throw new Error('Separe treino, validação e teste por participante: são necessárias pelo menos 3 pes
        throw new Error('Separe treino, validação e teste por participante: são necessárias pelo menos 3 pessoas.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const quantidadeTeste = Math.max(1, Math.floor(participantes.length * 0.2));
    const quantidadeTeste = Math.max(1, Math.floor(participantes.length * 0.2));
    // Declara ou atualiza os dados usados por este trecho: const quantidadeValidacao = Math.max(1, Math.floor(participantes.length * 0.2));
    const quantidadeValidacao = Math.max(1, Math.floor(participantes.length * 0.2));
    // Declara ou atualiza os dados usados por este trecho: const treino = new Set(participantes.slice(quantidadeTeste + quantidadeValidacao));
    const treino = new Set(participantes.slice(quantidadeTeste + quantidadeValidacao));
    // Declara ou atualiza os dados usados por este trecho: const validacao = new Set(participantes.slice(quantidadeTeste, quantidadeTeste + quantidadeValidacao));
    const validacao = new Set(participantes.slice(quantidadeTeste, quantidadeTeste + quantidadeValidacao));
    // Declara ou atualiza os dados usados por este trecho: const teste = new Set(participantes.slice(0, quantidadeTeste));
    const teste = new Set(participantes.slice(0, quantidadeTeste));
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: treino: registros.filter((registro) => treino.has(registro.participanteId)),
        treino: registros.filter((registro) => treino.has(registro.participanteId)),
        // Continua a instrução iniciada nas linhas anteriores: validacao: registros.filter((registro) => validacao.has(registro.participanteId)),
        validacao: registros.filter((registro) => validacao.has(registro.participanteId)),
        // Continua a instrução iniciada nas linhas anteriores: teste: registros.filter((registro) => teste.has(registro.participanteId)),
        teste: registros.filter((registro) => teste.has(registro.participanteId)),
        // Continua a instrução iniciada nas linhas anteriores: grupos: { treino: [...treino], validacao: [...validacao], teste: [...teste] },
        grupos: { treino: [...treino], validacao: [...validacao], teste: [...teste] },
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function pontosRegistro(registro, espaco) {
function pontosRegistro(registro, espaco) {
    // Controla este caminho condicional: if (espaco === 'imagem') return registro.landmarks;
    if (espaco === 'imagem') return registro.landmarks;
    // World Landmarker pode omitir os scores; os scores 2D da MESMA amostra são usados.
    // Controla este caminho condicional: if (!Array.isArray(registro.worldLandmarks)) return null;
    if (!Array.isArray(registro.worldLandmarks)) return null;
    // Devolve o resultado desta função: return registro.worldLandmarks.map((ponto, indice) => ponto && ({
    return registro.worldLandmarks.map((ponto, indice) => ponto && ({
        // Continua a instrução iniciada nas linhas anteriores: ...ponto,
        ...ponto,
        // Continua a instrução iniciada nas linhas anteriores: visibility: ponto.visibility ?? ponto.visibilityScore
        visibility: ponto.visibility ?? ponto.visibilityScore
            // Continua a instrução iniciada nas linhas anteriores: ?? registro.landmarks[indice]?.visibility ?? registro.landmarks[indice]?.visibilityScore,
            ?? registro.landmarks[indice]?.visibility ?? registro.landmarks[indice]?.visibilityScore,
        // Continua a instrução iniciada nas linhas anteriores: presence: ponto.presence ?? ponto.presenceScore
        presence: ponto.presence ?? ponto.presenceScore
            // Continua a instrução iniciada nas linhas anteriores: ?? registro.landmarks[indice]?.presence ?? registro.landmarks[indice]?.presenceScore
            ?? registro.landmarks[indice]?.presence ?? registro.landmarks[indice]?.presenceScore
            // Continua a instrução iniciada nas linhas anteriores: ?? registro.landmarks[indice]?.visibility ?? registro.landmarks[indice]?.visibilityScore,
            ?? registro.landmarks[indice]?.visibility ?? registro.landmarks[indice]?.visibilityScore,
    // Fecha a estrutura aberta nas linhas anteriores.
    }));
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function amostrarDistribuido(registros, maximo) {
function amostrarDistribuido(registros, maximo) {
    // Round robin por pessoa e sessão evita que uma gravação longa domine os vizinhos.
    // Declara ou atualiza os dados usados por este trecho: const grupos = new Map();
    const grupos = new Map();
    // Repete este bloco conforme a condição indicada: for (const registro of registros) {
    for (const registro of registros) {
        // Declara ou atualiza os dados usados por este trecho: const chave = `${registro.participanteId}\u0000${registro.sessaoId}`;
        const chave = `${registro.participanteId}\u0000${registro.sessaoId}`;
        // Controla este caminho condicional: if (!grupos.has(chave)) grupos.set(chave, []);
        if (!grupos.has(chave)) grupos.set(chave, []);
        // Continua a instrução iniciada nas linhas anteriores: grupos.get(chave).push(registro);
        grupos.get(chave).push(registro);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const filas = [...grupos.values()].map((grupo) => grupo.sort((a, b) => a.timestampMs - b.timestampMs));
    const filas = [...grupos.values()].map((grupo) => grupo.sort((a, b) => a.timestampMs - b.timestampMs));
    // Declara ou atualiza os dados usados por este trecho: const resultado = [];
    const resultado = [];
    // Declara ou atualiza os dados usados por este trecho: let indice = 0;
    let indice = 0;
    // Repete este bloco conforme a condição indicada: while (resultado.length < maximo && filas.some((fila) => indice < fila.length)) {
    while (resultado.length < maximo && filas.some((fila) => indice < fila.length)) {
        // Repete este bloco conforme a condição indicada: for (const fila of filas) {
        for (const fila of filas) {
            // Controla este caminho condicional: if (indice < fila.length && resultado.length < maximo) resultado.push(fila[indice]);
            if (indice < fila.length && resultado.length < maximo) resultado.push(fila[indice]);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Atribui o valor calculado a partir desta expressão: indice += 1;
        indice += 1;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return resultado;
    return resultado;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function treinarModelo(registros, opcoes = {}) {
export function treinarModelo(registros, opcoes = {}) {
    // Declara ou atualiza os dados usados por este trecho: const { exercicioId } = validarRegistros(registros);
    const { exercicioId } = validarRegistros(registros);
    // Declara ou atualiza os dados usados por este trecho: const divisao = dividirPorParticipante(registros, opcoes.seed);
    const divisao = dividirPorParticipante(registros, opcoes.seed);
    // Declara ou atualiza os dados usados por este trecho: const { espaco = 'imagem', lado = 'bilateral', pares } = opcoes;
    const { espaco = 'imagem', lado = 'bilateral', pares } = opcoes;
    // Declara ou atualiza os dados usados por este trecho: const maximoPorClasse = opcoes.maximoPorClasse ?? 200;
    const maximoPorClasse = opcoes.maximoPorClasse ?? 200;
    // Controla este caminho condicional: if (!Number.isInteger(maximoPorClasse) || maximoPorClasse < 1 || maximoPorClasse > 1000) {
    if (!Number.isInteger(maximoPorClasse) || maximoPorClasse < 1 || maximoPorClasse > 1000) {
        // Sinaliza uma falha lançando este erro: throw new Error('maximoPorClasse precisa ser inteiro entre 1 e 1.000.');
        throw new Error('maximoPorClasse precisa ser inteiro entre 1 e 1.000.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const classes = [...new Set(registros.map((registro) => registro.classe))].sort();
    const classes = [...new Set(registros.map((registro) => registro.classe))].sort();
    // Declara ou atualiza os dados usados por este trecho: const avisos = [];
    const avisos = [];
    // Declara ou atualiza os dados usados por este trecho: const amostras = [];
    const amostras = [];
    // Declara ou atualiza os dados usados por este trecho: const descartados = Object.create(null);
    const descartados = Object.create(null);
    // Declara ou atualiza os dados usados por este trecho: const porClasse = Object.create(null);
    const porClasse = Object.create(null);
    // Declara ou atualiza os dados usados por este trecho: let paresResolvidos = pares;
    let paresResolvidos = pares;
    // Repete este bloco conforme a condição indicada: for (const classe of classes) {
    for (const classe of classes) {
        // Declara ou atualiza os dados usados por este trecho: const candidatos = divisao.treino.filter((registro) => registro.classe === classe);
        const candidatos = divisao.treino.filter((registro) => registro.classe === classe);
        // Controla este caminho condicional: if (candidatos.length === 0) throw new Error(`Classe ${classe} sem pessoa no treino. Colete essa classe e
        if (candidatos.length === 0) throw new Error(`Classe ${classe} sem pessoa no treino. Colete essa classe em mais participantes.`);
        // Declara ou atualiza os dados usados por este trecho: const validos = [];
        const validos = [];
        // Repete este bloco conforme a condição indicada: for (const registro of candidatos) {
        for (const registro of candidatos) {
            // Declara ou atualiza os dados usados por este trecho: const pose = criarEmbeddingPose(pontosRegistro(registro, espaco), {
            const pose = criarEmbeddingPose(pontosRegistro(registro, espaco), {
                // Continua a instrução iniciada nas linhas anteriores: espaco, lado, pares, visibilidadeMinima: opcoes.parametros?.visibilidadeMinima ?? 0.6,
                espaco, lado, pares, visibilidadeMinima: opcoes.parametros?.visibilidadeMinima ?? 0.6,
            // Fecha a estrutura aberta nas linhas anteriores.
            });
            // Controla este caminho condicional: if (!pose.valido) descartados[pose.motivo] = (descartados[pose.motivo] ?? 0) + 1;
            if (!pose.valido) descartados[pose.motivo] = (descartados[pose.motivo] ?? 0) + 1;
            // Controla este caminho condicional: else validos.push({ ...registro, embedding: pose.embedding });
            else validos.push({ ...registro, embedding: pose.embedding });
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (!validos.length) throw new Error(`Classe ${classe} sem poses visíveis e válidas no treino.`);
        if (!validos.length) throw new Error(`Classe ${classe} sem poses visíveis e válidas no treino.`);
        // Declara ou atualiza os dados usados por este trecho: const escolhidos = amostrarDistribuido(validos, maximoPorClasse);
        const escolhidos = amostrarDistribuido(validos, maximoPorClasse);
        // Continua a instrução iniciada nas linhas anteriores: amostras.push(...escolhidos.map((registro) => ({ classe, embedding: registro.embedding })));
        amostras.push(...escolhidos.map((registro) => ({ classe, embedding: registro.embedding })));
        // Atribui o valor calculado a partir desta expressão: porClasse[classe] = {
        porClasse[classe] = {
            // Continua a instrução iniciada nas linhas anteriores: registros: candidatos.length, validos: validos.length, amostras: escolhidos.length,
            registros: candidatos.length, validos: validos.length, amostras: escolhidos.length,
            // Continua a instrução iniciada nas linhas anteriores: participantes: new Set(validos.map((registro) => registro.participanteId)).size,
            participantes: new Set(validos.map((registro) => registro.participanteId)).size,
        // Fecha a estrutura aberta nas linhas anteriores.
        };
        // Controla este caminho condicional: if (porClasse[classe].participantes < 3 || validos.length < 100) {
        if (porClasse[classe].participantes < 3 || validos.length < 100) {
            // Continua a instrução iniciada nas linhas anteriores: avisos.push(`Classe ${classe}: coleta pequena (${porClasse[classe].participantes} pessoas; ${validos.length} p
            avisos.push(`Classe ${classe}: coleta pequena (${porClasse[classe].participantes} pessoas; ${validos.length} poses válidas).`);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const salt = randomBytes(16).toString('hex');
    const salt = randomBytes(16).toString('hex');
    // Declara ou atualiza os dados usados por este trecho: const modelo = {
    const modelo = {
        // Continua a instrução iniciada nas linhas anteriores: tipo: 'mova-pose-knn', versao: 1, exercicioId, espaco, lado,
        tipo: 'mova-pose-knn', versao: 1, exercicioId, espaco, lado,
        // Continua a instrução iniciada nas linhas anteriores: ...(paresResolvidos ? { pares: paresResolvidos } : {}),
        ...(paresResolvidos ? { pares: paresResolvidos } : {}),
        // Continua a instrução iniciada nas linhas anteriores: parametros: {
        parametros: {
            // Continua a instrução iniciada nas linhas anteriores: vizinhosFiltro: 30, vizinhosVoto: 10, visibilidadeMinima: 0.6,
            vizinhosFiltro: 30, vizinhosVoto: 10, visibilidadeMinima: 0.6,
            // Continua a instrução iniciada nas linhas anteriores: confiancaMinima: 0.7, margemMinima: 0.15, distanciaMaxima: 0.25,
            confiancaMinima: 0.7, margemMinima: 0.15, distanciaMaxima: 0.25,
            // Continua a instrução iniciada nas linhas anteriores: ...opcoes.parametros,
            ...opcoes.parametros,
        // Fecha a estrutura aberta nas linhas anteriores.
        },
        // Continua a instrução iniciada nas linhas anteriores: classes, amostras,
        classes, amostras,
        // Continua a instrução iniciada nas linhas anteriores: metadados: {
        metadados: {
            // Continua a instrução iniciada nas linhas anteriores: geradoEm: new Date().toISOString(), metodo: 'landmarks-torso-pairwise-knn-duas-etapas',
            geradoEm: new Date().toISOString(), metodo: 'landmarks-torso-pairwise-knn-duas-etapas',
            // Continua a instrução iniciada nas linhas anteriores: finalidade: 'pesquisa-validacao-local', aprovadoClinicamente: false,
            finalidade: 'pesquisa-validacao-local', aprovadoClinicamente: false,
            // Continua a instrução iniciada nas linhas anteriores: escoresCalibrados: false, seed: opcoes.seed ?? 'mova-v1', porClasse, descartados,
            escoresCalibrados: false, seed: opcoes.seed ?? 'mova-v1', porClasse, descartados,
            // Continua a instrução iniciada nas linhas anteriores: separacao: {
            separacao: {
                // Continua a instrução iniciada nas linhas anteriores: estrategia: 'participante-todas-as-sessoes', salt,
                estrategia: 'participante-todas-as-sessoes', salt,
                // Continua a instrução iniciada nas linhas anteriores: grupos: Object.fromEntries(Object.entries(divisao.grupos).map(([grupo, pessoas]) => [grupo, {
                grupos: Object.fromEntries(Object.entries(divisao.grupos).map(([grupo, pessoas]) => [grupo, {
                    // Continua a instrução iniciada nas linhas anteriores: participantesHashes: pessoas.map((pessoa) => hashIdentidade(pessoa, salt)),
                    participantesHashes: pessoas.map((pessoa) => hashIdentidade(pessoa, salt)),
                    // Continua a instrução iniciada nas linhas anteriores: sessoesHashes: [...new Set(divisao[grupo].map((registro) => registro.sessaoId))]
                    sessoesHashes: [...new Set(divisao[grupo].map((registro) => registro.sessaoId))]
                        // Continua a instrução iniciada nas linhas anteriores: .map((sessao) => hashIdentidade(sessao, salt)),
                        .map((sessao) => hashIdentidade(sessao, salt)),
                    // Continua a instrução iniciada nas linhas anteriores: registros: divisao[grupo].length,
                    registros: divisao[grupo].length,
                // Fecha a estrutura aberta nas linhas anteriores.
                }])),
            // Fecha a estrutura aberta nas linhas anteriores.
            },
        // Fecha a estrutura aberta nas linhas anteriores.
        },
    // Fecha a estrutura aberta nas linhas anteriores.
    };
    // Declara ou atualiza os dados usados por este trecho: const configValidada = validarModeloPose(modelo);
    const configValidada = validarModeloPose(modelo);
    // Atribui o valor calculado a partir desta expressão: paresResolvidos = configValidada.pares;
    paresResolvidos = configValidada.pares;
    // Atribui o valor calculado a partir desta expressão: modelo.pares = paresResolvidos;
    modelo.pares = paresResolvidos;
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: modelo,
        modelo,
        // Continua a instrução iniciada nas linhas anteriores: relatorio: {
        relatorio: {
            // Continua a instrução iniciada nas linhas anteriores: versao: 1, finalidade: 'avaliação de software, sem validação clínica', avisos,
            versao: 1, finalidade: 'avaliação de software, sem validação clínica', avisos,
            // Continua a instrução iniciada nas linhas anteriores: treino: { participantes: divisao.grupos.treino.length, amostras: amostras.length, porClasse, descartados },
            treino: { participantes: divisao.grupos.treino.length, amostras: amostras.length, porClasse, descartados },
            // Continua a instrução iniciada nas linhas anteriores: validacao: avaliarModelo(divisao.validacao, modelo),
            validacao: avaliarModelo(divisao.validacao, modelo),
            // Continua a instrução iniciada nas linhas anteriores: teste: avaliarModelo(divisao.teste, modelo),
            teste: avaliarModelo(divisao.teste, modelo),
            // Continua a instrução iniciada nas linhas anteriores: observacao: 'Parâmetros não são ajustados usando o teste. Ajuste na validação e preserve um teste final indepe
            observacao: 'Parâmetros não são ajustados usando o teste. Ajuste na validação e preserve um teste final independente.',
        // Fecha a estrutura aberta nas linhas anteriores.
        },
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function verificarSeparacao(registros, modelo) {
export function verificarSeparacao(registros, modelo) {
    // Declara ou atualiza os dados usados por este trecho: const separacao = modelo.metadados?.separacao;
    const separacao = modelo.metadados?.separacao;
    // Controla este caminho condicional: if (!separacao?.salt || !separacao.grupos?.treino?.participantesHashes
    if (!separacao?.salt || !separacao.grupos?.treino?.participantesHashes
        // Continua a instrução iniciada nas linhas anteriores: || !separacao.grupos?.treino?.sessoesHashes) {
        || !separacao.grupos?.treino?.sessoesHashes) {
        // Sinaliza uma falha lançando este erro: throw new Error('Modelo sem metadados de separação. Gere-o pelo comando train para uma avaliação sem
        throw new Error('Modelo sem metadados de separação. Gere-o pelo comando train para uma avaliação sem vazamento.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const pessoasTreino = new Set(separacao.grupos.treino.participantesHashes);
    const pessoasTreino = new Set(separacao.grupos.treino.participantesHashes);
    // Declara ou atualiza os dados usados por este trecho: const sessoesTreino = new Set(separacao.grupos.treino.sessoesHashes);
    const sessoesTreino = new Set(separacao.grupos.treino.sessoesHashes);
    // Controla este caminho condicional: if (registros.some((registro) => pessoasTreino.has(hashIdentidade(registro.participanteId, separacao.salt
    if (registros.some((registro) => pessoasTreino.has(hashIdentidade(registro.participanteId, separacao.salt))
        // Continua a instrução iniciada nas linhas anteriores: || sessoesTreino.has(hashIdentidade(registro.sessaoId, separacao.salt)))) {
        || sessoesTreino.has(hashIdentidade(registro.sessaoId, separacao.salt)))) {
        // Sinaliza uma falha lançando este erro: throw new Error('Avaliação recusada: pessoa ou sessão do treinamento aparece na avaliação. Use somen
        throw new Error('Avaliação recusada: pessoa ou sessão do treinamento aparece na avaliação. Use somente pessoas independentes.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function avaliarModelo(registros, modelo) {
export function avaliarModelo(registros, modelo) {
    // Declara ou atualiza os dados usados por este trecho: const { exercicioId } = validarRegistros(registros);
    const { exercicioId } = validarRegistros(registros);
    // Controla este caminho condicional: if (modelo.exercicioId !== exercicioId) throw new Error('Exercício do dataset não corresponde ao modelo.'
    if (modelo.exercicioId !== exercicioId) throw new Error('Exercício do dataset não corresponde ao modelo.');
    // Continua a instrução iniciada nas linhas anteriores: verificarSeparacao(registros, modelo);
    verificarSeparacao(registros, modelo);
    // Declara ou atualiza os dados usados por este trecho: const classificador = criarClassificador(modelo);
    const classificador = criarClassificador(modelo);
    // Declara ou atualiza os dados usados por este trecho: const classes = [...new Set([...modelo.classes, ...registros.map((registro) => registro.classe)])];
    const classes = [...new Set([...modelo.classes, ...registros.map((registro) => registro.classe)])];
    // Declara ou atualiza os dados usados por este trecho: const colunas = [...classes, '__desconhecido__'];
    const colunas = [...classes, '__desconhecido__'];
    // Controla este caminho condicional: if (classes.includes('__desconhecido__')) throw new Error('Classe reservada: __desconhecido__.');
    if (classes.includes('__desconhecido__')) throw new Error('Classe reservada: __desconhecido__.');
    // Declara ou atualiza os dados usados por este trecho: const matrizConfusao = Object.fromEntries(classes.map((classe) => [classe,
    const matrizConfusao = Object.fromEntries(classes.map((classe) => [classe,
        // Continua a instrução iniciada nas linhas anteriores: Object.fromEntries(colunas.map((coluna) => [coluna, 0])),
        Object.fromEntries(colunas.map((coluna) => [coluna, 0])),
    // Fecha a estrutura aberta nas linhas anteriores.
    ]));
    // Declara ou atualiza os dados usados por este trecho: const motivosRejeicao = {};
    const motivosRejeicao = {};
    // Declara ou atualiza os dados usados por este trecho: let corretos = 0;
    let corretos = 0;
    // Declara ou atualiza os dados usados por este trecho: let aceitos = 0;
    let aceitos = 0;
    // Repete este bloco conforme a condição indicada: for (const registro of registros) {
    for (const registro of registros) {
        // Declara ou atualiza os dados usados por este trecho: const resultado = classificador.classificar(pontosRegistro(registro, modelo.espaco), {
        const resultado = classificador.classificar(pontosRegistro(registro, modelo.espaco), {
            // Continua a instrução iniciada nas linhas anteriores: exercicioId, lado: modelo.lado, espaco: modelo.espaco,
            exercicioId, lado: modelo.lado, espaco: modelo.espaco,
        // Fecha a estrutura aberta nas linhas anteriores.
        });
        // Continua a instrução iniciada nas linhas anteriores: matrizConfusao[registro.classe][resultado.classe ?? '__desconhecido__'] += 1;
        matrizConfusao[registro.classe][resultado.classe ?? '__desconhecido__'] += 1;
        // Controla este caminho condicional: if (resultado.classe === registro.classe) corretos += 1;
        if (resultado.classe === registro.classe) corretos += 1;
        // Controla este caminho condicional: if (resultado.classe) aceitos += 1;
        if (resultado.classe) aceitos += 1;
        // Controla este caminho condicional: else motivosRejeicao[resultado.motivo] = (motivosRejeicao[resultado.motivo] ?? 0) + 1;
        else motivosRejeicao[resultado.motivo] = (motivosRejeicao[resultado.motivo] ?? 0) + 1;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const porClasse = Object.fromEntries(classes.map((classe) => {
    const porClasse = Object.fromEntries(classes.map((classe) => {
        // Declara ou atualiza os dados usados por este trecho: const suporte = Object.values(matrizConfusao[classe]).reduce((a, b) => a + b, 0);
        const suporte = Object.values(matrizConfusao[classe]).reduce((a, b) => a + b, 0);
        // Declara ou atualiza os dados usados por este trecho: const tp = matrizConfusao[classe][classe];
        const tp = matrizConfusao[classe][classe];
        // Declara ou atualiza os dados usados por este trecho: const fp = classes.filter((outra) => outra !== classe)
        const fp = classes.filter((outra) => outra !== classe)
            // Continua a instrução iniciada nas linhas anteriores: .reduce((total, outra) => total + matrizConfusao[outra][classe], 0);
            .reduce((total, outra) => total + matrizConfusao[outra][classe], 0);
        // Declara ou atualiza os dados usados por este trecho: const fn = suporte - tp;
        const fn = suporte - tp;
        // Declara ou atualiza os dados usados por este trecho: const tn = registros.length - tp - fp - fn;
        const tn = registros.length - tp - fp - fn;
        // Declara ou atualiza os dados usados por este trecho: const precisao = tp + fp ? tp / (tp + fp) : null;
        const precisao = tp + fp ? tp / (tp + fp) : null;
        // Declara ou atualiza os dados usados por este trecho: const sensibilidade = suporte ? tp / suporte : null;
        const sensibilidade = suporte ? tp / suporte : null;
        // Devolve o resultado desta função: return [classe, {
        return [classe, {
            // Continua a instrução iniciada nas linhas anteriores: suporte, verdadeirosPositivos: tp, falsosPositivos: fp, falsosNegativos: fn,
            suporte, verdadeirosPositivos: tp, falsosPositivos: fp, falsosNegativos: fn,
            // Continua a instrução iniciada nas linhas anteriores: precisao, sensibilidade, taxaFalsosPositivos: fp + tn ? fp / (fp + tn) : null,
            precisao, sensibilidade, taxaFalsosPositivos: fp + tn ? fp / (fp + tn) : null,
            // Continua a instrução iniciada nas linhas anteriores: f1: precisao !== null && sensibilidade !== null && precisao + sensibilidade > 0
            f1: precisao !== null && sensibilidade !== null && precisao + sensibilidade > 0
                // Continua a instrução iniciada nas linhas anteriores: ? 2 * precisao * sensibilidade / (precisao + sensibilidade) : 0,
                ? 2 * precisao * sensibilidade / (precisao + sensibilidade) : 0,
        // Fecha a estrutura aberta nas linhas anteriores.
        }];
    // Fecha a estrutura aberta nas linhas anteriores.
    }));
    // Declara ou atualiza os dados usados por este trecho: const recalls = Object.values(porClasse).map((valor) => valor.sensibilidade).filter((valor) => valor !==
    const recalls = Object.values(porClasse).map((valor) => valor.sensibilidade).filter((valor) => valor !== null);
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: registros: registros.length, participantes: new Set(registros.map((registro) => registro.participanteId)).size
        registros: registros.length, participantes: new Set(registros.map((registro) => registro.participanteId)).size,
        // Continua a instrução iniciada nas linhas anteriores: sessoes: new Set(registros.map((registro) => registro.sessaoId)).size,
        sessoes: new Set(registros.map((registro) => registro.sessaoId)).size,
        // Continua a instrução iniciada nas linhas anteriores: acuracia: corretos / registros.length,
        acuracia: corretos / registros.length,
        // Continua a instrução iniciada nas linhas anteriores: acuraciaBalanceada: recalls.reduce((a, b) => a + b, 0) / recalls.length,
        acuraciaBalanceada: recalls.reduce((a, b) => a + b, 0) / recalls.length,
        // Continua a instrução iniciada nas linhas anteriores: cobertura: aceitos / registros.length,
        cobertura: aceitos / registros.length,
        // Continua a instrução iniciada nas linhas anteriores: acuraciaEntreAceitos: aceitos ? corretos / aceitos : null,
        acuraciaEntreAceitos: aceitos ? corretos / aceitos : null,
        // Continua a instrução iniciada nas linhas anteriores: rejeicoes: registros.length - aceitos, motivosRejeicao, porClasse,
        rejeicoes: registros.length - aceitos, motivosRejeicao, porClasse,
        // Continua a instrução iniciada nas linhas anteriores: matrizConfusao, orientacaoMatriz: 'linhas=real; colunas=predito; desconhecido conta como erro/abstenção',
        matrizConfusao, orientacaoMatriz: 'linhas=real; colunas=predito; desconhecido conta como erro/abstenção',
        // Continua a instrução iniciada nas linhas anteriores: limitacao: 'Métricas por quadro são correlacionadas; avalie também por pessoa, sessão e vídeo independente.',
        limitacao: 'Métricas por quadro são correlacionadas; avalie também por pessoa, sessão e vídeo independente.',
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function obterPontosRegistro(registro, espaco) {
export function obterPontosRegistro(registro, espaco) {
    // Devolve o resultado desta função: return pontosRegistro(registro, espaco);
    return pontosRegistro(registro, espaco);
// Fecha a estrutura aberta nas linhas anteriores.
}
