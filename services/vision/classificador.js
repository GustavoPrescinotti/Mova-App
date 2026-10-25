// Classificador local inspirado no exemplo oficial MediaPipe Pose Classification.
// Escores k-NN são heurísticos; não são probabilidades clínicas calibradas.
// Exporta a declaração ou valor indicado para uso em outros módulos: export const VERSAO_MODELO_POSE = 1;
export const VERSAO_MODELO_POSE = 1;
// Exporta a declaração ou valor indicado para uso em outros módulos: export const TIPO_MODELO_POSE = 'mova-pose-knn';
export const TIPO_MODELO_POSE = 'mova-pose-knn';

// Declara ou atualiza os dados usados por este trecho: const TORSO = [11, 12, 23, 24];
const TORSO = [11, 12, 23, 24];
// Declara ou atualiza os dados usados por este trecho: const PARES_ESQUERDOS = [[11, 13], [13, 15], [11, 15], [23, 25], [25, 27], [23, 27], [11, 23]];
const PARES_ESQUERDOS = [[11, 13], [13, 15], [11, 15], [23, 25], [25, 27], [23, 27], [11, 23]];
// Declara ou atualiza os dados usados por este trecho: const PARES_DIREITOS = PARES_ESQUERDOS.map(([a, b]) => [a + 1, b + 1]);
const PARES_DIREITOS = PARES_ESQUERDOS.map(([a, b]) => [a + 1, b + 1]);
// Declara ou atualiza os dados usados por este trecho: const PARAMETROS = Object.freeze({
const PARAMETROS = Object.freeze({
    // Continua a instrução iniciada nas linhas anteriores: vizinhosFiltro: 30,
    vizinhosFiltro: 30,
    // Continua a instrução iniciada nas linhas anteriores: vizinhosVoto: 10,
    vizinhosVoto: 10,
    // Continua a instrução iniciada nas linhas anteriores: visibilidadeMinima: 0.6,
    visibilidadeMinima: 0.6,
    // Continua a instrução iniciada nas linhas anteriores: confiancaMinima: 0.7,
    confiancaMinima: 0.7,
    // Continua a instrução iniciada nas linhas anteriores: margemMinima: 0.15,
    margemMinima: 0.15,
    // Continua a instrução iniciada nas linhas anteriores: distanciaMaxima: 0.25,
    distanciaMaxima: 0.25,
// Fecha a estrutura aberta nas linhas anteriores.
});

// Define uma função para agrupar este comportamento: function paresPadrao(lado) {
function paresPadrao(lado) {
    // Controla este caminho condicional: if (lado === 'esquerdo') return PARES_ESQUERDOS;
    if (lado === 'esquerdo') return PARES_ESQUERDOS;
    // Controla este caminho condicional: if (lado === 'direito') return PARES_DIREITOS;
    if (lado === 'direito') return PARES_DIREITOS;
    // Devolve o resultado desta função: return [...PARES_ESQUERDOS, ...PARES_DIREITOS, [15, 16], [27, 28]];
    return [...PARES_ESQUERDOS, ...PARES_DIREITOS, [15, 16], [27, 28]];
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function pontoValido(ponto, espaco, minimo) {
function pontoValido(ponto, espaco, minimo) {
    // Controla este caminho condicional: if (!ponto || !Number.isFinite(ponto.x) || !Number.isFinite(ponto.y)) return false;
    if (!ponto || !Number.isFinite(ponto.x) || !Number.isFinite(ponto.y)) return false;
    // Controla este caminho condicional: if (espaco === 'world' && (!Number.isFinite(ponto.z)
    if (espaco === 'world' && (!Number.isFinite(ponto.z)
        // Continua a instrução iniciada nas linhas anteriores: || ['x', 'y', 'z'].some((dim) => Math.abs(ponto[dim]) > 100))) return false;
        || ['x', 'y', 'z'].some((dim) => Math.abs(ponto[dim]) > 100))) return false;
    // Controla este caminho condicional: if (espaco === 'imagem' && (ponto.x < 0 || ponto.x > 1 || ponto.y < 0 || ponto.y > 1)) return false;
    if (espaco === 'imagem' && (ponto.x < 0 || ponto.x > 1 || ponto.y < 0 || ponto.y > 1)) return false;
    // Declara ou atualiza os dados usados por este trecho: const visibilidade = ponto.visibility ?? ponto.visibilityScore;
    const visibilidade = ponto.visibility ?? ponto.visibilityScore;
    // Declara ou atualiza os dados usados por este trecho: const presenca = ponto.presence ?? ponto.presenceScore ?? visibilidade;
    const presenca = ponto.presence ?? ponto.presenceScore ?? visibilidade;
    // Devolve o resultado desta função: return Number.isFinite(visibilidade) && visibilidade >= minimo
    return Number.isFinite(visibilidade) && visibilidade >= minimo
        // Continua a instrução iniciada nas linhas anteriores: && Number.isFinite(presenca) && presenca >= minimo;
        && Number.isFinite(presenca) && presenca >= minimo;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function configurarEmbedding(opcoes) {
function configurarEmbedding(opcoes) {
    // Declara ou atualiza os dados usados por este trecho: const espaco = opcoes.espaco ?? 'imagem';
    const espaco = opcoes.espaco ?? 'imagem';
    // Declara ou atualiza os dados usados por este trecho: const lado = opcoes.lado ?? 'bilateral';
    const lado = opcoes.lado ?? 'bilateral';
    // Controla este caminho condicional: if (!['imagem', 'world'].includes(espaco)) throw new Error('Espaço do modelo inválido.');
    if (!['imagem', 'world'].includes(espaco)) throw new Error('Espaço do modelo inválido.');
    // Controla este caminho condicional: if (!['esquerdo', 'direito', 'bilateral'].includes(lado)) throw new Error('Lado do modelo inválido.');
    if (!['esquerdo', 'direito', 'bilateral'].includes(lado)) throw new Error('Lado do modelo inválido.');
    // Declara ou atualiza os dados usados por este trecho: const pares = opcoes.pares ?? paresPadrao(lado);
    const pares = opcoes.pares ?? paresPadrao(lado);
    // Controla este caminho condicional: if (!Array.isArray(pares) || pares.length < 1 || pares.length > 100
    if (!Array.isArray(pares) || pares.length < 1 || pares.length > 100
        // Continua a instrução iniciada nas linhas anteriores: || !Array.from(pares).every((par) => Array.isArray(par) && par.length === 2
        || !Array.from(pares).every((par) => Array.isArray(par) && par.length === 2
            // Continua a instrução iniciada nas linhas anteriores: && Array.from(par).every((indice) => Number.isInteger(indice) && indice >= 0 && indice <= 32)
            && Array.from(par).every((indice) => Number.isInteger(indice) && indice >= 0 && indice <= 32)
            // Continua a instrução iniciada nas linhas anteriores: && par[0] !== par[1])) throw new Error('Pares de articulações inválidos.');
            && par[0] !== par[1])) throw new Error('Pares de articulações inválidos.');
    // Declara ou atualiza os dados usados por este trecho: const visibilidadeMinima = opcoes.visibilidadeMinima ?? 0.6;
    const visibilidadeMinima = opcoes.visibilidadeMinima ?? 0.6;
    // Controla este caminho condicional: if (!Number.isFinite(visibilidadeMinima) || visibilidadeMinima < 0 || visibilidadeMinima > 1) {
    if (!Number.isFinite(visibilidadeMinima) || visibilidadeMinima < 0 || visibilidadeMinima > 1) {
        // Sinaliza uma falha lançando este erro: throw new Error('Visibilidade mínima inválida.');
        throw new Error('Visibilidade mínima inválida.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return { espaco, lado, pares, visibilidadeMinima };
    return { espaco, lado, pares, visibilidadeMinima };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function criarEmbeddingPose(landmarks, opcoes = {}) {
export function criarEmbeddingPose(landmarks, opcoes = {}) {
    // Declara ou atualiza os dados usados por este trecho: const config = configurarEmbedding(opcoes);
    const config = configurarEmbedding(opcoes);
    // Declara ou atualiza os dados usados por este trecho: const indices = [...new Set([...TORSO, ...config.pares.flat()])];
    const indices = [...new Set([...TORSO, ...config.pares.flat()])];
    // Controla este caminho condicional: if (!Array.isArray(landmarks) || indices.some((indice) => !pontoValido(
    if (!Array.isArray(landmarks) || indices.some((indice) => !pontoValido(
        // Continua a instrução iniciada nas linhas anteriores: landmarks[indice], config.espaco, config.visibilidadeMinima,
        landmarks[indice], config.espaco, config.visibilidadeMinima,
    // Continua a instrução iniciada nas linhas anteriores: ))) return { valido: false, motivo: 'pontos_insuficientes', embedding: null, qualidade: 0 };
    ))) return { valido: false, motivo: 'pontos_insuficientes', embedding: null, qualidade: 0 };

    // Declara ou atualiza os dados usados por este trecho: const dimensoes = config.espaco === 'world' ? ['x', 'y', 'z'] : ['x', 'y'];
    const dimensoes = config.espaco === 'world' ? ['x', 'y', 'z'] : ['x', 'y'];
    // Declara ou atualiza os dados usados por este trecho: const medio = (a, b) => dimensoes.map((dim) => (landmarks[a][dim] + landmarks[b][dim]) / 2);
    const medio = (a, b) => dimensoes.map((dim) => (landmarks[a][dim] + landmarks[b][dim]) / 2);
    // Declara ou atualiza os dados usados por este trecho: const quadril = medio(23, 24);
    const quadril = medio(23, 24);
    // Declara ou atualiza os dados usados por este trecho: const ombros = medio(11, 12);
    const ombros = medio(11, 12);
    // Declara ou atualiza os dados usados por este trecho: const torso = ombros.map((valor, indice) => valor - quadril[indice]);
    const torso = ombros.map((valor, indice) => valor - quadril[indice]);
    // Declara ou atualiza os dados usados por este trecho: const escala = Math.hypot(...torso);
    const escala = Math.hypot(...torso);
    // Controla este caminho condicional: if (!Number.isFinite(escala) || escala < 1e-6 || Math.hypot(torso[0], torso[1]) < escala * 0.15) {
    if (!Number.isFinite(escala) || escala < 1e-6 || Math.hypot(torso[0], torso[1]) < escala * 0.15) {
        // Devolve o resultado desta função: return { valido: false, motivo: 'torso_degenerado', embedding: null, qualidade: 0 };
        return { valido: false, motivo: 'torso_degenerado', embedding: null, qualidade: 0 };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Corrige inclinação no plano da imagem. Não espelha lados nem remove rotações 3D.
    // Declara ou atualiza os dados usados por este trecho: const rotacao = -Math.PI / 2 - Math.atan2(torso[1], torso[0]);
    const rotacao = -Math.PI / 2 - Math.atan2(torso[1], torso[0]);
    // Declara ou atualiza os dados usados por este trecho: const cos = Math.cos(rotacao);
    const cos = Math.cos(rotacao);
    // Declara ou atualiza os dados usados por este trecho: const sin = Math.sin(rotacao);
    const sin = Math.sin(rotacao);
    // Declara ou atualiza os dados usados por este trecho: const normalizados = new Map(indices.map((indice) => {
    const normalizados = new Map(indices.map((indice) => {
        // Declara ou atualiza os dados usados por este trecho: const vetor = dimensoes.map((dim, i) => (landmarks[indice][dim] - quadril[i]) / escala);
        const vetor = dimensoes.map((dim, i) => (landmarks[indice][dim] - quadril[i]) / escala);
        // Declara ou atualiza os dados usados por este trecho: const [x, y] = vetor;
        const [x, y] = vetor;
        // Atribui o valor calculado a partir desta expressão: vetor[0] = x * cos - y * sin;
        vetor[0] = x * cos - y * sin;
        // Atribui o valor calculado a partir desta expressão: vetor[1] = x * sin + y * cos;
        vetor[1] = x * sin + y * cos;
        // Devolve o resultado desta função: return [indice, vetor];
        return [indice, vetor];
    // Fecha a estrutura aberta nas linhas anteriores.
    }));
    // Declara ou atualiza os dados usados por este trecho: const embedding = config.pares.flatMap(([a, b]) => normalizados.get(b)
    const embedding = config.pares.flatMap(([a, b]) => normalizados.get(b)
        // Continua a instrução iniciada nas linhas anteriores: .map((valor, indice) => valor - normalizados.get(a)[indice]));
        .map((valor, indice) => valor - normalizados.get(a)[indice]));
    // Declara ou atualiza os dados usados por este trecho: const qualidade = Math.min(...indices.map((indice) => landmarks[indice].visibility
    const qualidade = Math.min(...indices.map((indice) => landmarks[indice].visibility
        // Continua a instrução iniciada nas linhas anteriores: ?? landmarks[indice].visibilityScore));
        ?? landmarks[indice].visibilityScore));
    // Devolve o resultado desta função: return { valido: true, motivo: null, embedding, qualidade };
    return { valido: true, motivo: null, embedding, qualidade };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function parametrosValidos(parametros) {
function parametrosValidos(parametros) {
    // Controla este caminho condicional: if (!Number.isInteger(parametros.vizinhosFiltro) || parametros.vizinhosFiltro < 1
    if (!Number.isInteger(parametros.vizinhosFiltro) || parametros.vizinhosFiltro < 1
        // Continua a instrução iniciada nas linhas anteriores: || !Number.isInteger(parametros.vizinhosVoto) || parametros.vizinhosVoto < 1
        || !Number.isInteger(parametros.vizinhosVoto) || parametros.vizinhosVoto < 1
        // Continua a instrução iniciada nas linhas anteriores: || parametros.vizinhosFiltro < parametros.vizinhosVoto) throw new Error('Quantidade de vizinhos inválida.');
        || parametros.vizinhosFiltro < parametros.vizinhosVoto) throw new Error('Quantidade de vizinhos inválida.');
    // Repete este bloco conforme a condição indicada: for (const chave of ['visibilidadeMinima', 'confiancaMinima', 'margemMinima']) {
    for (const chave of ['visibilidadeMinima', 'confiancaMinima', 'margemMinima']) {
        // Controla este caminho condicional: if (!Number.isFinite(parametros[chave]) || parametros[chave] < 0 || parametros[chave] > 1) {
        if (!Number.isFinite(parametros[chave]) || parametros[chave] < 0 || parametros[chave] > 1) {
            // Sinaliza uma falha lançando este erro: throw new Error(`Parâmetro inválido: ${chave}.`);
            throw new Error(`Parâmetro inválido: ${chave}.`);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (!Number.isFinite(parametros.distanciaMaxima) || parametros.distanciaMaxima <= 0) {
    if (!Number.isFinite(parametros.distanciaMaxima) || parametros.distanciaMaxima <= 0) {
        // Sinaliza uma falha lançando este erro: throw new Error('Distância máxima inválida.');
        throw new Error('Distância máxima inválida.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return parametros;
    return parametros;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function validarModeloPose(modelo) {
export function validarModeloPose(modelo) {
    // Controla este caminho condicional: if (!modelo || modelo.tipo !== TIPO_MODELO_POSE || modelo.versao !== VERSAO_MODELO_POSE) {
    if (!modelo || modelo.tipo !== TIPO_MODELO_POSE || modelo.versao !== VERSAO_MODELO_POSE) {
        // Sinaliza uma falha lançando este erro: throw new Error('Modelo de pose incompatível.');
        throw new Error('Modelo de pose incompatível.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (modelo.exercicioId !== undefined && (typeof modelo.exercicioId !== 'string'
    if (modelo.exercicioId !== undefined && (typeof modelo.exercicioId !== 'string'
        // Continua a instrução iniciada nas linhas anteriores: || !modelo.exercicioId.trim() || modelo.exercicioId.length > 120)) throw new Error('Exercício do modelo inváli
        || !modelo.exercicioId.trim() || modelo.exercicioId.length > 120)) throw new Error('Exercício do modelo inválido.');
    // Declara ou atualiza os dados usados por este trecho: const config = configurarEmbedding(modelo);
    const config = configurarEmbedding(modelo);
    // Declara ou atualiza os dados usados por este trecho: const parametros = parametrosValidos({ ...PARAMETROS, ...modelo.parametros });
    const parametros = parametrosValidos({ ...PARAMETROS, ...modelo.parametros });
    // Declara ou atualiza os dados usados por este trecho: const tamanho = config.pares.length * (config.espaco === 'world' ? 3 : 2);
    const tamanho = config.pares.length * (config.espaco === 'world' ? 3 : 2);
    // Controla este caminho condicional: if (!Array.isArray(modelo.classes) || modelo.classes.length < 2 || modelo.classes.length > 100
    if (!Array.isArray(modelo.classes) || modelo.classes.length < 2 || modelo.classes.length > 100
        // Continua a instrução iniciada nas linhas anteriores: || new Set(modelo.classes).size !== modelo.classes.length
        || new Set(modelo.classes).size !== modelo.classes.length
        // Continua a instrução iniciada nas linhas anteriores: || Array.from(modelo.classes).some((classe) => typeof classe !== 'string' || !classe.trim()
        || Array.from(modelo.classes).some((classe) => typeof classe !== 'string' || !classe.trim()
            // Continua a instrução iniciada nas linhas anteriores: || classe.length > 120 || classe === '__desconhecido__')) {
            || classe.length > 120 || classe === '__desconhecido__')) {
        // Sinaliza uma falha lançando este erro: throw new Error('Modelo precisa de duas a cem classes distintas.');
        throw new Error('Modelo precisa de duas a cem classes distintas.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (!Array.isArray(modelo.amostras) || modelo.amostras.length < 2 || modelo.amostras.length > 5000
    if (!Array.isArray(modelo.amostras) || modelo.amostras.length < 2 || modelo.amostras.length > 5000
        // Continua a instrução iniciada nas linhas anteriores: || !Array.from(modelo.amostras).every((amostra) => amostra && modelo.classes.includes(amostra.classe)
        || !Array.from(modelo.amostras).every((amostra) => amostra && modelo.classes.includes(amostra.classe)
            // Continua a instrução iniciada nas linhas anteriores: && Array.isArray(amostra.embedding) && amostra.embedding.length === tamanho
            && Array.isArray(amostra.embedding) && amostra.embedding.length === tamanho
            // Continua a instrução iniciada nas linhas anteriores: && Array.from(amostra.embedding).every(Number.isFinite))) throw new Error('Amostras do modelo inválidas (limit
            && Array.from(amostra.embedding).every(Number.isFinite))) throw new Error('Amostras do modelo inválidas (limite: 5.000).');
    // Controla este caminho condicional: if (modelo.classes.some((classe) => !modelo.amostras.some((amostra) => amostra.classe === classe))) {
    if (modelo.classes.some((classe) => !modelo.amostras.some((amostra) => amostra.classe === classe))) {
        // Sinaliza uma falha lançando este erro: throw new Error('Classe sem amostras no modelo.');
        throw new Error('Classe sem amostras no modelo.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return { ...config, parametros };
    return { ...config, parametros };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function desconhecido(motivo, complemento = {}) {
function desconhecido(motivo, complemento = {}) {
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: valido: false, classe: null, motivo, confianca: 0, margem: 0,
        valido: false, classe: null, motivo, confianca: 0, margem: 0,
        // Continua a instrução iniciada nas linhas anteriores: distancia: null, probabilidades: {}, ...complemento,
        distancia: null, probabilidades: {}, ...complemento,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function classificarValidado(landmarks, modelo, config, opcoes) {
function classificarValidado(landmarks, modelo, config, opcoes) {
    // Controla este caminho condicional: if (opcoes.lado && opcoes.lado !== config.lado) return desconhecido('lado_incompativel');
    if (opcoes.lado && opcoes.lado !== config.lado) return desconhecido('lado_incompativel');
    // Controla este caminho condicional: if (opcoes.espaco && opcoes.espaco !== config.espaco) return desconhecido('espaco_incompativel');
    if (opcoes.espaco && opcoes.espaco !== config.espaco) return desconhecido('espaco_incompativel');
    // Controla este caminho condicional: if (opcoes.exercicioId !== undefined && String(opcoes.exercicioId) !== modelo.exercicioId) {
    if (opcoes.exercicioId !== undefined && String(opcoes.exercicioId) !== modelo.exercicioId) {
        // Devolve o resultado desta função: return desconhecido('exercicio_incompativel');
        return desconhecido('exercicio_incompativel');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const pose = criarEmbeddingPose(landmarks, { ...config, visibilidadeMinima: config.parametros.visibilidad
    const pose = criarEmbeddingPose(landmarks, { ...config, visibilidadeMinima: config.parametros.visibilidadeMinima });
    // Controla este caminho condicional: if (!pose.valido) return desconhecido(pose.motivo);
    if (!pose.valido) return desconhecido(pose.motivo);
    // Declara ou atualiza os dados usados por este trecho: const { parametros } = config;
    const { parametros } = config;
    // Maior diferença evita que uma articulação discrepante seja diluída na média.
    // Declara ou atualiza os dados usados por este trecho: const candidatos = modelo.amostras.map((amostra, indice) => {
    const candidatos = modelo.amostras.map((amostra, indice) => {
        // Declara ou atualiza os dados usados por este trecho: const diferencas = amostra.embedding.map((valor, i) => Math.abs(valor - pose.embedding[i]));
        const diferencas = amostra.embedding.map((valor, i) => Math.abs(valor - pose.embedding[i]));
        // Devolve o resultado desta função: return {
        return {
            // Continua a instrução iniciada nas linhas anteriores: classe: amostra.classe, indice,
            classe: amostra.classe, indice,
            // Continua a instrução iniciada nas linhas anteriores: maxima: Math.max(...diferencas), media: diferencas.reduce((a, b) => a + b, 0) / diferencas.length,
            maxima: Math.max(...diferencas), media: diferencas.reduce((a, b) => a + b, 0) / diferencas.length,
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }).sort((a, b) => a.maxima - b.maxima || a.indice - b.indice)
    }).sort((a, b) => a.maxima - b.maxima || a.indice - b.indice)
        // Continua a instrução iniciada nas linhas anteriores: .slice(0, parametros.vizinhosFiltro)
        .slice(0, parametros.vizinhosFiltro)
        // Continua a instrução iniciada nas linhas anteriores: .sort((a, b) => a.media - b.media || a.indice - b.indice)
        .sort((a, b) => a.media - b.media || a.indice - b.indice)
        // Continua a instrução iniciada nas linhas anteriores: .slice(0, parametros.vizinhosVoto);
        .slice(0, parametros.vizinhosVoto);
    // Declara ou atualiza os dados usados por este trecho: const distancia = candidatos[0].media;
    const distancia = candidatos[0].media;
    // Controla este caminho condicional: if (distancia > parametros.distanciaMaxima) return desconhecido('fora_distribuicao', { distancia });
    if (distancia > parametros.distanciaMaxima) return desconhecido('fora_distribuicao', { distancia });
    // Declara ou atualiza os dados usados por este trecho: const votos = Object.fromEntries(modelo.classes.map((classe) => [classe, 0]));
    const votos = Object.fromEntries(modelo.classes.map((classe) => [classe, 0]));
    // Repete este bloco conforme a condição indicada: for (const candidato of candidatos) {
    for (const candidato of candidatos) {
        // Controla este caminho condicional: if (candidato.media <= parametros.distanciaMaxima) votos[candidato.classe] += 1 / (0.001 + candidato.medi
        if (candidato.media <= parametros.distanciaMaxima) votos[candidato.classe] += 1 / (0.001 + candidato.media);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const total = Object.values(votos).reduce((a, b) => a + b, 0);
    const total = Object.values(votos).reduce((a, b) => a + b, 0);
    // Declara ou atualiza os dados usados por este trecho: const probabilidades = Object.fromEntries(modelo.classes.map((classe) => [classe, votos[classe] / total])
    const probabilidades = Object.fromEntries(modelo.classes.map((classe) => [classe, votos[classe] / total]));
    // Declara ou atualiza os dados usados por este trecho: const ranking = Object.entries(probabilidades).sort((a, b) => b[1] - a[1]);
    const ranking = Object.entries(probabilidades).sort((a, b) => b[1] - a[1]);
    // Declara ou atualiza os dados usados por este trecho: const [classe, confianca] = ranking[0];
    const [classe, confianca] = ranking[0];
    // Declara ou atualiza os dados usados por este trecho: const margem = confianca - ranking[1][1];
    const margem = confianca - ranking[1][1];
    // Declara ou atualiza os dados usados por este trecho: const detalhe = { confianca, margem, distancia, probabilidades, qualidade: pose.qualidade };
    const detalhe = { confianca, margem, distancia, probabilidades, qualidade: pose.qualidade };
    // Controla este caminho condicional: if (confianca < parametros.confiancaMinima || margem < parametros.margemMinima) {
    if (confianca < parametros.confiancaMinima || margem < parametros.margemMinima) {
        // Devolve o resultado desta função: return desconhecido('classe_ambigua', detalhe);
        return desconhecido('classe_ambigua', detalhe);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return { valido: true, classe, motivo: null, ...detalhe };
    return { valido: true, classe, motivo: null, ...detalhe };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function classificarPose(landmarks, modelo, opcoes = {}) {
export function classificarPose(landmarks, modelo, opcoes = {}) {
    // Controla este caminho condicional: if (!modelo) return desconhecido('modelo_nao_configurado');
    if (!modelo) return desconhecido('modelo_nao_configurado');
    // Devolve o resultado desta função: return classificarValidado(landmarks, modelo, validarModeloPose(modelo), opcoes);
    return classificarValidado(landmarks, modelo, validarModeloPose(modelo), opcoes);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function criarClassificador(modelo) {
export function criarClassificador(modelo) {
    // Continua a instrução iniciada nas linhas anteriores: validarModeloPose(modelo);
    validarModeloPose(modelo);
    // Cópia independente: mutações do chamador não alteram o classificador em execução.
    // Declara ou atualiza os dados usados por este trecho: const copia = JSON.parse(JSON.stringify(modelo));
    const copia = JSON.parse(JSON.stringify(modelo));
    // Declara ou atualiza os dados usados por este trecho: const config = validarModeloPose(copia);
    const config = validarModeloPose(copia);
    // Devolve o resultado desta função: return Object.freeze({
    return Object.freeze({
        // Continua a instrução iniciada nas linhas anteriores: classificar: (landmarks, opcoes = {}) => classificarValidado(landmarks, copia, config, opcoes),
        classificar: (landmarks, opcoes = {}) => classificarValidado(landmarks, copia, config, opcoes),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
