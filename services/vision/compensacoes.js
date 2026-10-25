// Importa os módulos ou valores indicados: import { calcularAngulo, pontosVisiveis } from './angulos.js';
import { calcularAngulo, pontosVisiveis } from './angulos.js';

// Declara ou atualiza os dados usados por este trecho: const distancia = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const distancia = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
// Declara ou atualiza os dados usados por este trecho: const visivel = (pontos, config, ...indices) => indices.every(indice => pontosVisiveis(
const visivel = (pontos, config, ...indices) => indices.every(indice => pontosVisiveis(
    // Continua a instrução iniciada nas linhas anteriores: pontos, indice, indice, indice, config.visibilidadeMinima ?? 0.6,
    pontos, indice, indice, indice, config.visibilidadeMinima ?? 0.6,
// Fecha a estrutura aberta nas linhas anteriores.
));

// Define uma função para agrupar este comportamento: function lateralidade(config) {
function lateralidade(config) {
    // Declara ou atualiza os dados usados por este trecho: const lado = config.numeroArticulacao % 2 ? 0 : 1;
    const lado = config.numeroArticulacao % 2 ? 0 : 1;
    // Devolve o resultado desta função: return { ombro: 11 + lado, cotovelo: 13 + lado, quadril: 23 + lado, ombroOposto: 12 - lado };
    return { ombro: 11 + lado, cotovelo: 13 + lado, quadril: 23 + lado, ombroOposto: 12 - lado };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function eixoTronco(pontos, config) {
function eixoTronco(pontos, config) {
    // Declara ou atualiza os dados usados por este trecho: const { ombro, quadril } = lateralidade(config);
    const { ombro, quadril } = lateralidade(config);
    // Controla este caminho condicional: if (!visivel(pontos, config, ombro, quadril)) return null;
    if (!visivel(pontos, config, ombro, quadril)) return null;
    // Declara ou atualiza os dados usados por este trecho: const tamanho = distancia(pontos[ombro], pontos[quadril]);
    const tamanho = distancia(pontos[ombro], pontos[quadril]);
    // Controla este caminho condicional: if (tamanho <= 0.08) return null;
    if (tamanho <= 0.08) return null;
    // Devolve o resultado desta função: return { tamanho, x: (pontos[ombro].x - pontos[quadril].x) / tamanho,
    return { tamanho, x: (pontos[ombro].x - pontos[quadril].x) / tamanho,
        // Continua a instrução iniciada nas linhas anteriores: y: (pontos[ombro].y - pontos[quadril].y) / tamanho };
        y: (pontos[ombro].y - pontos[quadril].y) / tamanho };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function perspectivaFrontal(pontos, config) {
function perspectivaFrontal(pontos, config) {
    // Controla este caminho condicional: if (config.plano !== 'frontal' || !visivel(pontos, config, 11, 12, 23, 24)) return false;
    if (config.plano !== 'frontal' || !visivel(pontos, config, 11, 12, 23, 24)) return false;
    // Declara ou atualiza os dados usados por este trecho: const tronco = (distancia(pontos[11], pontos[23]) + distancia(pontos[12], pontos[24])) / 2;
    const tronco = (distancia(pontos[11], pontos[23]) + distancia(pontos[12], pontos[24])) / 2;
    // Heurística conservadora da vista declarada. Perfil fechado não vira avaliação frontal.
    // Devolve o resultado desta função: return tronco > 0.08 && distancia(pontos[11], pontos[12]) / tronco >= 0.18
    return tronco > 0.08 && distancia(pontos[11], pontos[12]) / tronco >= 0.18
        // Continua a instrução iniciada nas linhas anteriores: && Math.abs(pontos[23].x - pontos[24].x) > 0.06;
        && Math.abs(pontos[23].x - pontos[24].x) > 0.06;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function criarReferenciaCompensacoes(pontos, config, posicao) {
export function criarReferenciaCompensacoes(pontos, config, posicao) {
    // Declara ou atualiza os dados usados por este trecho: const { ombro, cotovelo, ombroOposto, quadril } = lateralidade(config);
    const { ombro, cotovelo, ombroOposto, quadril } = lateralidade(config);
    // Declara ou atualiza os dados usados por este trecho: const ref = { posicao };
    const ref = { posicao };
    // Declara ou atualiza os dados usados por este trecho: const tronco = eixoTronco(pontos, config);
    const tronco = eixoTronco(pontos, config);
    // Controla este caminho condicional: if (tronco) {
    if (tronco) {
        // Atribui o valor calculado a partir desta expressão: ref.tronco = tronco.tamanho;
        ref.tronco = tronco.tamanho;
        // Atribui o valor calculado a partir desta expressão: ref.eixoTronco = [tronco.x, tronco.y];
        ref.eixoTronco = [tronco.x, tronco.y];
        // Controla este caminho condicional: if (visivel(pontos, config, cotovelo)) {
        if (visivel(pontos, config, cotovelo)) {
            // Atribui o valor calculado a partir desta expressão: ref.afastamentoCotovelo = distancia(pontos[cotovelo], pontos[quadril]) / tronco.tamanho;
            ref.afastamentoCotovelo = distancia(pontos[cotovelo], pontos[quadril]) / tronco.tamanho;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (visivel(pontos, config, ombroOposto) && posicao !== 'deitado'
        if (visivel(pontos, config, ombroOposto) && posicao !== 'deitado'
            // Continua a instrução iniciada nas linhas anteriores: && Math.abs(tronco.y) > Math.abs(tronco.x) * 1.2) {
            && Math.abs(tronco.y) > Math.abs(tronco.x) * 1.2) {
            // Atribui o valor calculado a partir desta expressão: ref.alturaOmbro = (pontos[ombro].y - pontos[ombroOposto].y) / tronco.tamanho;
            ref.alturaOmbro = (pontos[ombro].y - pontos[ombroOposto].y) / tronco.tamanho;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Regras independentes: a ausência de um calcanhar não remove a referência dos joelhos.
    // Controla este caminho condicional: if (perspectivaFrontal(pontos, config) && visivel(pontos, config, 25, 26, 27, 28)) {
    if (perspectivaFrontal(pontos, config) && visivel(pontos, config, 25, 26, 27, 28)) {
        // Atribui o valor calculado a partir desta expressão: ref.larguraQuadril = Math.abs(pontos[23].x - pontos[24].x);
        ref.larguraQuadril = Math.abs(pontos[23].x - pontos[24].x);
        // Declara ou atualiza os dados usados por este trecho: const angulos = [calcularAngulo(pontos, 23, 25, 27), calcularAngulo(pontos, 24, 26, 28)];
        const angulos = [calcularAngulo(pontos, 23, 25, 27), calcularAngulo(pontos, 24, 26, 28)];
        // Controla este caminho condicional: if (angulos.every(Number.isFinite)) ref.angulosJoelho = angulos;
        if (angulos.every(Number.isFinite)) ref.angulosJoelho = angulos;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (tronco && posicao === 'em_pe' && visivel(pontos, config, 29, 30, 31, 32)) {
    if (tronco && posicao === 'em_pe' && visivel(pontos, config, 29, 30, 31, 32)) {
        // Atribui o valor calculado a partir desta expressão: ref.alturaCalcanhares = [pontos[31].y - pontos[29].y, pontos[32].y - pontos[30].y];
        ref.alturaCalcanhares = [pontos[31].y - pontos[29].y, pontos[32].y - pontos[30].y];
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return ref;
    return ref;
// Fecha a estrutura aberta nas linhas anteriores.
}

// "avaliada" significa que TODAS as regras habilitadas tinham evidência no quadro.
// Uma compensação observada continua sendo reportada mesmo se outra regra é desconhecida.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function avaliarCompensacoes(pontos, ref, config) {
export function avaliarCompensacoes(pontos, ref, config) {
    // Declara ou atualiza os dados usados por este trecho: const regras = [...new Set(config.compensacoes ?? [])];
    const regras = [...new Set(config.compensacoes ?? [])];
    // Controla este caminho condicional: if (!ref || !regras.length) return {
    if (!ref || !regras.length) return {
        // Continua a instrução iniciada nas linhas anteriores: avaliada: false, motivo: null, regrasAvaliadas: [], regrasPendentes: regras, cobertura: 0,
        avaliada: false, motivo: null, regrasAvaliadas: [], regrasPendentes: regras, cobertura: 0,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
    // Declara ou atualiza os dados usados por este trecho: const { ombro, cotovelo, quadril, ombroOposto } = lateralidade(config);
    const { ombro, cotovelo, quadril, ombroOposto } = lateralidade(config);
    // Declara ou atualiza os dados usados por este trecho: const tronco = eixoTronco(pontos, config);
    const tronco = eixoTronco(pontos, config);
    // Declara ou atualiza os dados usados por este trecho: const resultados = new Map();
    const resultados = new Map();
    // Declara ou atualiza os dados usados por este trecho: const registrar = (regra, mensagem = null) => resultados.set(regra, mensagem);
    const registrar = (regra, mensagem = null) => resultados.set(regra, mensagem);

    // Controla este caminho condicional: if (regras.includes('tronco') && tronco && Array.isArray(ref.eixoTronco)
    if (regras.includes('tronco') && tronco && Array.isArray(ref.eixoTronco)
        // Continua a instrução iniciada nas linhas anteriores: && ref.eixoTronco.length === 2 && ref.eixoTronco.every(Number.isFinite)) {
        && ref.eixoTronco.length === 2 && ref.eixoTronco.every(Number.isFinite)) {
        // Declara ou atualiza os dados usados por este trecho: const desvio = Math.hypot(tronco.x - ref.eixoTronco[0], tronco.y - ref.eixoTronco[1]);
        const desvio = Math.hypot(tronco.x - ref.eixoTronco[0], tronco.y - ref.eixoTronco[1]);
        // Continua a instrução iniciada nas linhas anteriores: registrar('tronco', desvio > 0.35 ? 'Mantenha o tronco estável durante o movimento.' : null);
        registrar('tronco', desvio > 0.35 ? 'Mantenha o tronco estável durante o movimento.' : null);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (regras.includes('ombro_elevado') && tronco && Number.isFinite(ref.alturaOmbro)
    if (regras.includes('ombro_elevado') && tronco && Number.isFinite(ref.alturaOmbro)
        // Continua a instrução iniciada nas linhas anteriores: && ref.posicao !== 'deitado' && Math.abs(tronco.y) > Math.abs(tronco.x) * 1.2
        && ref.posicao !== 'deitado' && Math.abs(tronco.y) > Math.abs(tronco.x) * 1.2
        // Continua a instrução iniciada nas linhas anteriores: && visivel(pontos, config, ombroOposto)) {
        && visivel(pontos, config, ombroOposto)) {
        // Declara ou atualiza os dados usados por este trecho: const altura = (pontos[ombro].y - pontos[ombroOposto].y) / tronco.tamanho;
        const altura = (pontos[ombro].y - pontos[ombroOposto].y) / tronco.tamanho;
        // Continua a instrução iniciada nas linhas anteriores: registrar('ombro_elevado', ref.alturaOmbro - altura > 0.25
        registrar('ombro_elevado', ref.alturaOmbro - altura > 0.25
            // Continua a instrução iniciada nas linhas anteriores: ? 'Evite levantar o ombro durante o movimento.' : null);
            ? 'Evite levantar o ombro durante o movimento.' : null);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (regras.includes('cotovelo_afastado') && tronco && Number.isFinite(ref.afastamentoCotovelo)
    if (regras.includes('cotovelo_afastado') && tronco && Number.isFinite(ref.afastamentoCotovelo)
        // Continua a instrução iniciada nas linhas anteriores: && visivel(pontos, config, cotovelo)) {
        && visivel(pontos, config, cotovelo)) {
        // Declara ou atualiza os dados usados por este trecho: const diferenca = distancia(pontos[cotovelo], pontos[quadril]) / tronco.tamanho - ref.afastamentoCotovelo
        const diferenca = distancia(pontos[cotovelo], pontos[quadril]) / tronco.tamanho - ref.afastamentoCotovelo;
        // Continua a instrução iniciada nas linhas anteriores: registrar('cotovelo_afastado', diferenca > 0.25 ? 'Mantenha o cotovelo próximo ao corpo.' : null);
        registrar('cotovelo_afastado', diferenca > 0.25 ? 'Mantenha o cotovelo próximo ao corpo.' : null);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const vistaFrontal = perspectivaFrontal(pontos, config) && ref.larguraQuadril > 0.06
    const vistaFrontal = perspectivaFrontal(pontos, config) && ref.larguraQuadril > 0.06
        // Continua a instrução iniciada nas linhas anteriores: && visivel(pontos, config, 25, 26, 27, 28);
        && visivel(pontos, config, 25, 26, 27, 28);
    // Controla este caminho condicional: if (vistaFrontal && regras.includes('joelho_medial')) {
    if (vistaFrontal && regras.includes('joelho_medial')) {
        // Declara ou atualiza os dados usados por este trecho: const largura = Math.abs(pontos[23].x - pontos[24].x);
        const largura = Math.abs(pontos[23].x - pontos[24].x);
        // Continua a instrução iniciada nas linhas anteriores: registrar('joelho_medial', Math.abs(pontos[25].x - pontos[26].x) < largura * 0.45
        registrar('joelho_medial', Math.abs(pontos[25].x - pontos[26].x) < largura * 0.45
            // Continua a instrução iniciada nas linhas anteriores: ? 'Mantenha os joelhos alinhados com os pés.' : null);
            ? 'Mantenha os joelhos alinhados com os pés.' : null);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (vistaFrontal && regras.includes('simetria') && ref.angulosJoelho?.length === 2
    if (vistaFrontal && regras.includes('simetria') && ref.angulosJoelho?.length === 2
        // Continua a instrução iniciada nas linhas anteriores: && ref.angulosJoelho.every(Number.isFinite)) {
        && ref.angulosJoelho.every(Number.isFinite)) {
        // Declara ou atualiza os dados usados por este trecho: const angulos = [calcularAngulo(pontos, 23, 25, 27), calcularAngulo(pontos, 24, 26, 28)];
        const angulos = [calcularAngulo(pontos, 23, 25, 27), calcularAngulo(pontos, 24, 26, 28)];
        // Controla este caminho condicional: if (angulos.every(Number.isFinite)) {
        if (angulos.every(Number.isFinite)) {
            // Declara ou atualiza os dados usados por este trecho: const diferenca = angulos[0] - angulos[1] - (ref.angulosJoelho[0] - ref.angulosJoelho[1]);
            const diferenca = angulos[0] - angulos[1] - (ref.angulosJoelho[0] - ref.angulosJoelho[1]);
            // Continua a instrução iniciada nas linhas anteriores: registrar('simetria', Math.abs(diferenca) > 20
            registrar('simetria', Math.abs(diferenca) > 20
                // Continua a instrução iniciada nas linhas anteriores: ? 'Faça o movimento de forma simétrica, conforme sua orientação.' : null);
                ? 'Faça o movimento de forma simétrica, conforme sua orientação.' : null);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (regras.includes('calcanhar') && tronco && ref.alturaCalcanhares?.length === 2
    if (regras.includes('calcanhar') && tronco && ref.alturaCalcanhares?.length === 2
        // Continua a instrução iniciada nas linhas anteriores: && ref.alturaCalcanhares.every(Number.isFinite) && ref.posicao === 'em_pe'
        && ref.alturaCalcanhares.every(Number.isFinite) && ref.posicao === 'em_pe'
        // Continua a instrução iniciada nas linhas anteriores: && visivel(pontos, config, 29, 30, 31, 32)) {
        && visivel(pontos, config, 29, 30, 31, 32)) {
        // Declara ou atualiza os dados usados por este trecho: const elevado = [0, 1].some(indice => (pontos[31 + indice].y - pontos[29 + indice].y)
        const elevado = [0, 1].some(indice => (pontos[31 + indice].y - pontos[29 + indice].y)
            // Continua a instrução iniciada nas linhas anteriores: - ref.alturaCalcanhares[indice] > tronco.tamanho * 0.15);
            - ref.alturaCalcanhares[indice] > tronco.tamanho * 0.15);
        // Continua a instrução iniciada nas linhas anteriores: registrar('calcanhar', elevado ? 'Mantenha os calcanhares apoiados.' : null);
        registrar('calcanhar', elevado ? 'Mantenha os calcanhares apoiados.' : null);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const regrasAvaliadas = regras.filter(regra => resultados.has(regra));
    const regrasAvaliadas = regras.filter(regra => resultados.has(regra));
    // Declara ou atualiza os dados usados por este trecho: const regrasPendentes = regras.filter(regra => !resultados.has(regra));
    const regrasPendentes = regras.filter(regra => !resultados.has(regra));
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: avaliada: regrasPendentes.length === 0,
        avaliada: regrasPendentes.length === 0,
        // Continua a instrução iniciada nas linhas anteriores: motivo: regras.map(regra => resultados.get(regra)).find(Boolean) ?? null,
        motivo: regras.map(regra => resultados.get(regra)).find(Boolean) ?? null,
        // Continua a instrução iniciada nas linhas anteriores: regrasAvaliadas, regrasPendentes, cobertura: regrasAvaliadas.length / regras.length,
        regrasAvaliadas, regrasPendentes, cobertura: regrasAvaliadas.length / regras.length,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}
