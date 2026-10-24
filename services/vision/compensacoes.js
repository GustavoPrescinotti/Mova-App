import { calcularAngulo, pontosVisiveis } from './angulos.js';

const distancia = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const visivel = (pontos, config, ...indices) => indices.every(indice => pontosVisiveis(
    pontos, indice, indice, indice, config.visibilidadeMinima ?? 0.6,
));

function lateralidade(config) {
    const lado = config.numeroArticulacao % 2 ? 0 : 1;
    return { ombro: 11 + lado, cotovelo: 13 + lado, quadril: 23 + lado, ombroOposto: 12 - lado };
}

function eixoTronco(pontos, config) {
    const { ombro, quadril } = lateralidade(config);
    if (!visivel(pontos, config, ombro, quadril)) return null;
    const tamanho = distancia(pontos[ombro], pontos[quadril]);
    if (tamanho <= 0.08) return null;
    return { tamanho, x: (pontos[ombro].x - pontos[quadril].x) / tamanho,
        y: (pontos[ombro].y - pontos[quadril].y) / tamanho };
}

function perspectivaFrontal(pontos, config) {
    if (config.plano !== 'frontal' || !visivel(pontos, config, 11, 12, 23, 24)) return false;
    const tronco = (distancia(pontos[11], pontos[23]) + distancia(pontos[12], pontos[24])) / 2;
    // Heurística conservadora da vista declarada. Perfil fechado não vira avaliação frontal.
    return tronco > 0.08 && distancia(pontos[11], pontos[12]) / tronco >= 0.18
        && Math.abs(pontos[23].x - pontos[24].x) > 0.06;
}

export function criarReferenciaCompensacoes(pontos, config, posicao) {
    const { ombro, cotovelo, ombroOposto, quadril } = lateralidade(config);
    const ref = { posicao };
    const tronco = eixoTronco(pontos, config);
    if (tronco) {
        ref.tronco = tronco.tamanho;
        ref.eixoTronco = [tronco.x, tronco.y];
        if (visivel(pontos, config, cotovelo)) {
            ref.afastamentoCotovelo = distancia(pontos[cotovelo], pontos[quadril]) / tronco.tamanho;
        }
        if (visivel(pontos, config, ombroOposto) && posicao !== 'deitado'
            && Math.abs(tronco.y) > Math.abs(tronco.x) * 1.2) {
            ref.alturaOmbro = (pontos[ombro].y - pontos[ombroOposto].y) / tronco.tamanho;
        }
    }
    // Regras independentes: a ausência de um calcanhar não remove a referência dos joelhos.
    if (perspectivaFrontal(pontos, config) && visivel(pontos, config, 25, 26, 27, 28)) {
        ref.larguraQuadril = Math.abs(pontos[23].x - pontos[24].x);
        const angulos = [calcularAngulo(pontos, 23, 25, 27), calcularAngulo(pontos, 24, 26, 28)];
        if (angulos.every(Number.isFinite)) ref.angulosJoelho = angulos;
    }
    if (tronco && posicao === 'em_pe' && visivel(pontos, config, 29, 30, 31, 32)) {
        ref.alturaCalcanhares = [pontos[31].y - pontos[29].y, pontos[32].y - pontos[30].y];
    }
    return ref;
}

// "avaliada" significa que TODAS as regras habilitadas tinham evidência no quadro.
// Uma compensação observada continua sendo reportada mesmo se outra regra é desconhecida.
export function avaliarCompensacoes(pontos, ref, config) {
    const regras = [...new Set(config.compensacoes ?? [])];
    if (!ref || !regras.length) return {
        avaliada: false, motivo: null, regrasAvaliadas: [], regrasPendentes: regras, cobertura: 0,
    };
    const { ombro, cotovelo, quadril, ombroOposto } = lateralidade(config);
    const tronco = eixoTronco(pontos, config);
    const resultados = new Map();
    const registrar = (regra, mensagem = null) => resultados.set(regra, mensagem);

    if (regras.includes('tronco') && tronco && Array.isArray(ref.eixoTronco)
        && ref.eixoTronco.length === 2 && ref.eixoTronco.every(Number.isFinite)) {
        const desvio = Math.hypot(tronco.x - ref.eixoTronco[0], tronco.y - ref.eixoTronco[1]);
        registrar('tronco', desvio > 0.35 ? 'Mantenha o tronco estável durante o movimento.' : null);
    }
    if (regras.includes('ombro_elevado') && tronco && Number.isFinite(ref.alturaOmbro)
        && ref.posicao !== 'deitado' && Math.abs(tronco.y) > Math.abs(tronco.x) * 1.2
        && visivel(pontos, config, ombroOposto)) {
        const altura = (pontos[ombro].y - pontos[ombroOposto].y) / tronco.tamanho;
        registrar('ombro_elevado', ref.alturaOmbro - altura > 0.25
            ? 'Evite levantar o ombro durante o movimento.' : null);
    }
    if (regras.includes('cotovelo_afastado') && tronco && Number.isFinite(ref.afastamentoCotovelo)
        && visivel(pontos, config, cotovelo)) {
        const diferenca = distancia(pontos[cotovelo], pontos[quadril]) / tronco.tamanho - ref.afastamentoCotovelo;
        registrar('cotovelo_afastado', diferenca > 0.25 ? 'Mantenha o cotovelo próximo ao corpo.' : null);
    }
    const vistaFrontal = perspectivaFrontal(pontos, config) && ref.larguraQuadril > 0.06
        && visivel(pontos, config, 25, 26, 27, 28);
    if (vistaFrontal && regras.includes('joelho_medial')) {
        const largura = Math.abs(pontos[23].x - pontos[24].x);
        registrar('joelho_medial', Math.abs(pontos[25].x - pontos[26].x) < largura * 0.45
            ? 'Mantenha os joelhos alinhados com os pés.' : null);
    }
    if (vistaFrontal && regras.includes('simetria') && ref.angulosJoelho?.length === 2
        && ref.angulosJoelho.every(Number.isFinite)) {
        const angulos = [calcularAngulo(pontos, 23, 25, 27), calcularAngulo(pontos, 24, 26, 28)];
        if (angulos.every(Number.isFinite)) {
            const diferenca = angulos[0] - angulos[1] - (ref.angulosJoelho[0] - ref.angulosJoelho[1]);
            registrar('simetria', Math.abs(diferenca) > 20
                ? 'Faça o movimento de forma simétrica, conforme sua orientação.' : null);
        }
    }
    if (regras.includes('calcanhar') && tronco && ref.alturaCalcanhares?.length === 2
        && ref.alturaCalcanhares.every(Number.isFinite) && ref.posicao === 'em_pe'
        && visivel(pontos, config, 29, 30, 31, 32)) {
        const elevado = [0, 1].some(indice => (pontos[31 + indice].y - pontos[29 + indice].y)
            - ref.alturaCalcanhares[indice] > tronco.tamanho * 0.15);
        registrar('calcanhar', elevado ? 'Mantenha os calcanhares apoiados.' : null);
    }
    const regrasAvaliadas = regras.filter(regra => resultados.has(regra));
    const regrasPendentes = regras.filter(regra => !resultados.has(regra));
    return {
        avaliada: regrasPendentes.length === 0,
        motivo: regras.map(regra => resultados.get(regra)).find(Boolean) ?? null,
        regrasAvaliadas, regrasPendentes, cobertura: regrasAvaliadas.length / regras.length,
    };
}
