// Classificador local inspirado no exemplo oficial MediaPipe Pose Classification.
// Escores k-NN são heurísticos; não são probabilidades clínicas calibradas.
export const VERSAO_MODELO_POSE = 1;
export const TIPO_MODELO_POSE = 'mova-pose-knn';

const TORSO = [11, 12, 23, 24];
const PARES_ESQUERDOS = [[11, 13], [13, 15], [11, 15], [23, 25], [25, 27], [23, 27], [11, 23]];
const PARES_DIREITOS = PARES_ESQUERDOS.map(([a, b]) => [a + 1, b + 1]);
const PARAMETROS = Object.freeze({
    vizinhosFiltro: 30,
    vizinhosVoto: 10,
    visibilidadeMinima: 0.6,
    confiancaMinima: 0.7,
    margemMinima: 0.15,
    distanciaMaxima: 0.25,
});

function paresPadrao(lado) {
    if (lado === 'esquerdo') return PARES_ESQUERDOS;
    if (lado === 'direito') return PARES_DIREITOS;
    return [...PARES_ESQUERDOS, ...PARES_DIREITOS, [15, 16], [27, 28]];
}

function pontoValido(ponto, espaco, minimo) {
    if (!ponto || !Number.isFinite(ponto.x) || !Number.isFinite(ponto.y)) return false;
    if (espaco === 'world' && (!Number.isFinite(ponto.z)
        || ['x', 'y', 'z'].some((dim) => Math.abs(ponto[dim]) > 100))) return false;
    if (espaco === 'imagem' && (ponto.x < 0 || ponto.x > 1 || ponto.y < 0 || ponto.y > 1)) return false;
    const visibilidade = ponto.visibility ?? ponto.visibilityScore;
    const presenca = ponto.presence ?? ponto.presenceScore ?? visibilidade;
    return Number.isFinite(visibilidade) && visibilidade >= minimo
        && Number.isFinite(presenca) && presenca >= minimo;
}

function configurarEmbedding(opcoes) {
    const espaco = opcoes.espaco ?? 'imagem';
    const lado = opcoes.lado ?? 'bilateral';
    if (!['imagem', 'world'].includes(espaco)) throw new Error('Espaço do modelo inválido.');
    if (!['esquerdo', 'direito', 'bilateral'].includes(lado)) throw new Error('Lado do modelo inválido.');
    const pares = opcoes.pares ?? paresPadrao(lado);
    if (!Array.isArray(pares) || pares.length < 1 || pares.length > 100
        || !Array.from(pares).every((par) => Array.isArray(par) && par.length === 2
            && Array.from(par).every((indice) => Number.isInteger(indice) && indice >= 0 && indice <= 32)
            && par[0] !== par[1])) throw new Error('Pares de articulações inválidos.');
    const visibilidadeMinima = opcoes.visibilidadeMinima ?? 0.6;
    if (!Number.isFinite(visibilidadeMinima) || visibilidadeMinima < 0 || visibilidadeMinima > 1) {
        throw new Error('Visibilidade mínima inválida.');
    }
    return { espaco, lado, pares, visibilidadeMinima };
}

export function criarEmbeddingPose(landmarks, opcoes = {}) {
    const config = configurarEmbedding(opcoes);
    const indices = [...new Set([...TORSO, ...config.pares.flat()])];
    if (!Array.isArray(landmarks) || indices.some((indice) => !pontoValido(
        landmarks[indice], config.espaco, config.visibilidadeMinima,
    ))) return { valido: false, motivo: 'pontos_insuficientes', embedding: null, qualidade: 0 };

    const dimensoes = config.espaco === 'world' ? ['x', 'y', 'z'] : ['x', 'y'];
    const medio = (a, b) => dimensoes.map((dim) => (landmarks[a][dim] + landmarks[b][dim]) / 2);
    const quadril = medio(23, 24);
    const ombros = medio(11, 12);
    const torso = ombros.map((valor, indice) => valor - quadril[indice]);
    const escala = Math.hypot(...torso);
    if (!Number.isFinite(escala) || escala < 1e-6 || Math.hypot(torso[0], torso[1]) < escala * 0.15) {
        return { valido: false, motivo: 'torso_degenerado', embedding: null, qualidade: 0 };
    }
    // Corrige inclinação no plano da imagem. Não espelha lados nem remove rotações 3D.
    const rotacao = -Math.PI / 2 - Math.atan2(torso[1], torso[0]);
    const cos = Math.cos(rotacao);
    const sin = Math.sin(rotacao);
    const normalizados = new Map(indices.map((indice) => {
        const vetor = dimensoes.map((dim, i) => (landmarks[indice][dim] - quadril[i]) / escala);
        const [x, y] = vetor;
        vetor[0] = x * cos - y * sin;
        vetor[1] = x * sin + y * cos;
        return [indice, vetor];
    }));
    const embedding = config.pares.flatMap(([a, b]) => normalizados.get(b)
        .map((valor, indice) => valor - normalizados.get(a)[indice]));
    const qualidade = Math.min(...indices.map((indice) => landmarks[indice].visibility
        ?? landmarks[indice].visibilityScore));
    return { valido: true, motivo: null, embedding, qualidade };
}

function parametrosValidos(parametros) {
    if (!Number.isInteger(parametros.vizinhosFiltro) || parametros.vizinhosFiltro < 1
        || !Number.isInteger(parametros.vizinhosVoto) || parametros.vizinhosVoto < 1
        || parametros.vizinhosFiltro < parametros.vizinhosVoto) throw new Error('Quantidade de vizinhos inválida.');
    for (const chave of ['visibilidadeMinima', 'confiancaMinima', 'margemMinima']) {
        if (!Number.isFinite(parametros[chave]) || parametros[chave] < 0 || parametros[chave] > 1) {
            throw new Error(`Parâmetro inválido: ${chave}.`);
        }
    }
    if (!Number.isFinite(parametros.distanciaMaxima) || parametros.distanciaMaxima <= 0) {
        throw new Error('Distância máxima inválida.');
    }
    return parametros;
}

export function validarModeloPose(modelo) {
    if (!modelo || modelo.tipo !== TIPO_MODELO_POSE || modelo.versao !== VERSAO_MODELO_POSE) {
        throw new Error('Modelo de pose incompatível.');
    }
    if (modelo.exercicioId !== undefined && (typeof modelo.exercicioId !== 'string'
        || !modelo.exercicioId.trim() || modelo.exercicioId.length > 120)) throw new Error('Exercício do modelo inválido.');
    const config = configurarEmbedding(modelo);
    const parametros = parametrosValidos({ ...PARAMETROS, ...modelo.parametros });
    const tamanho = config.pares.length * (config.espaco === 'world' ? 3 : 2);
    if (!Array.isArray(modelo.classes) || modelo.classes.length < 2 || modelo.classes.length > 100
        || new Set(modelo.classes).size !== modelo.classes.length
        || Array.from(modelo.classes).some((classe) => typeof classe !== 'string' || !classe.trim()
            || classe.length > 120 || classe === '__desconhecido__')) {
        throw new Error('Modelo precisa de duas a cem classes distintas.');
    }
    if (!Array.isArray(modelo.amostras) || modelo.amostras.length < 2 || modelo.amostras.length > 5000
        || !Array.from(modelo.amostras).every((amostra) => amostra && modelo.classes.includes(amostra.classe)
            && Array.isArray(amostra.embedding) && amostra.embedding.length === tamanho
            && Array.from(amostra.embedding).every(Number.isFinite))) throw new Error('Amostras do modelo inválidas (limite: 5.000).');
    if (modelo.classes.some((classe) => !modelo.amostras.some((amostra) => amostra.classe === classe))) {
        throw new Error('Classe sem amostras no modelo.');
    }
    return { ...config, parametros };
}

function desconhecido(motivo, complemento = {}) {
    return {
        valido: false, classe: null, motivo, confianca: 0, margem: 0,
        distancia: null, probabilidades: {}, ...complemento,
    };
}

function classificarValidado(landmarks, modelo, config, opcoes) {
    if (opcoes.lado && opcoes.lado !== config.lado) return desconhecido('lado_incompativel');
    if (opcoes.espaco && opcoes.espaco !== config.espaco) return desconhecido('espaco_incompativel');
    if (opcoes.exercicioId !== undefined && String(opcoes.exercicioId) !== modelo.exercicioId) {
        return desconhecido('exercicio_incompativel');
    }
    const pose = criarEmbeddingPose(landmarks, { ...config, visibilidadeMinima: config.parametros.visibilidadeMinima });
    if (!pose.valido) return desconhecido(pose.motivo);
    const { parametros } = config;
    // Maior diferença evita que uma articulação discrepante seja diluída na média.
    const candidatos = modelo.amostras.map((amostra, indice) => {
        const diferencas = amostra.embedding.map((valor, i) => Math.abs(valor - pose.embedding[i]));
        return {
            classe: amostra.classe, indice,
            maxima: Math.max(...diferencas), media: diferencas.reduce((a, b) => a + b, 0) / diferencas.length,
        };
    }).sort((a, b) => a.maxima - b.maxima || a.indice - b.indice)
        .slice(0, parametros.vizinhosFiltro)
        .sort((a, b) => a.media - b.media || a.indice - b.indice)
        .slice(0, parametros.vizinhosVoto);
    const distancia = candidatos[0].media;
    if (distancia > parametros.distanciaMaxima) return desconhecido('fora_distribuicao', { distancia });
    const votos = Object.fromEntries(modelo.classes.map((classe) => [classe, 0]));
    for (const candidato of candidatos) {
        if (candidato.media <= parametros.distanciaMaxima) votos[candidato.classe] += 1 / (0.001 + candidato.media);
    }
    const total = Object.values(votos).reduce((a, b) => a + b, 0);
    const probabilidades = Object.fromEntries(modelo.classes.map((classe) => [classe, votos[classe] / total]));
    const ranking = Object.entries(probabilidades).sort((a, b) => b[1] - a[1]);
    const [classe, confianca] = ranking[0];
    const margem = confianca - ranking[1][1];
    const detalhe = { confianca, margem, distancia, probabilidades, qualidade: pose.qualidade };
    if (confianca < parametros.confiancaMinima || margem < parametros.margemMinima) {
        return desconhecido('classe_ambigua', detalhe);
    }
    return { valido: true, classe, motivo: null, ...detalhe };
}

export function classificarPose(landmarks, modelo, opcoes = {}) {
    if (!modelo) return desconhecido('modelo_nao_configurado');
    return classificarValidado(landmarks, modelo, validarModeloPose(modelo), opcoes);
}

export function criarClassificador(modelo) {
    validarModeloPose(modelo);
    // Cópia independente: mutações do chamador não alteram o classificador em execução.
    const copia = JSON.parse(JSON.stringify(modelo));
    const config = validarModeloPose(copia);
    return Object.freeze({
        classificar: (landmarks, opcoes = {}) => classificarValidado(landmarks, copia, config, opcoes),
    });
}
