import { calcularAngulo, pontosVisiveis, suavizarAngulo } from './angulos.js';
import {
    ESTADOS,
    FRAMES_CONFIRMAR_PADRAO,
    atualizarFramesConfirmacao,
    calcularTempoRepeticao,
    criarEstadoExercicio,
    deveIniciarCronometro,
    obterAnguloAlvo,
    registrarRepeticaoValida,
    resetarMovimento,
    tempoMaximoExcedido,
    validarRepeticao,
    validarTempoRepeticao,
} from './repeticoes.js';

const TEMPO_SEM_POSE_MS = 1000;

export function criarSessaoExercicio() {
    return {
        ...criarEstadoExercicio(),
        anguloAtual: null,
        historicoAngulos: [],
        ultimoQuadroValidoMs: null,
        serieConcluida: false,
        repeticaoContada: false,
        tentativaIncorreta: false,
    };
}

export function processarQuadro(estadoAtual, landmarks, config, agoraMs = Date.now()) {
    if (estadoAtual.exercicioConcluido) {
        return {
            ...estadoAtual,
            serieConcluida: false,
            repeticaoContada: false,
            tentativaIncorreta: false,
        };
    }

    let proximo = {
        ...estadoAtual,
        serieConcluida: false,
        repeticaoContada: false,
        tentativaIncorreta: false,
    };

    if (!pontosVisiveis(landmarks, config.pontoA, config.pontoB, config.pontoC)) {
        const posePerdida = estadoAtual.ultimoQuadroValidoMs !== null
            && agoraMs - estadoAtual.ultimoQuadroValidoMs >= TEMPO_SEM_POSE_MS;
        if (posePerdida) {
            proximo = resetarMovimento(proximo);
            proximo.historicoAngulos = [];
        } else {
            proximo.framesConfirmacao = 0;
        }
        return {
            ...proximo,
            anguloAtual: null,
            mensagemStatus: landmarks?.length
                ? 'Articulação fora da câmera'
                : 'Pessoa não detectada',
            tipoMensagem: 'aviso',
        };
    }

    const anguloBruto = calcularAngulo(landmarks, config.pontoA, config.pontoB, config.pontoC);
    if (!Number.isFinite(anguloBruto)) return proximo;

    const historicoAngulos = [...estadoAtual.historicoAngulos];
    const anguloAtual = suavizarAngulo(anguloBruto, historicoAngulos);
    proximo = {
        ...proximo,
        anguloAtual,
        historicoAngulos,
        ultimoQuadroValidoMs: agoraMs,
    };

    if (
        proximo.mensagemStatus === 'Articulação fora da câmera'
        || proximo.mensagemStatus === 'Pessoa não detectada'
    ) {
        proximo.mensagemStatus = '';
        proximo.tipoMensagem = 'normal';
    }

    if (deveIniciarCronometro(
        proximo.estadoMovimento,
        proximo.inicioRepeticaoMs,
        anguloAtual,
        config.anguloInicial,
        config.tolerancia,
    )) {
        proximo.inicioRepeticaoMs = agoraMs;
    }

    if (proximo.inicioRepeticaoMs !== null) {
        proximo.tempoRepeticao = calcularTempoRepeticao(proximo.inicioRepeticaoMs, agoraMs);
        if (tempoMaximoExcedido(proximo.tempoRepeticao, config.tempoMaximo)) {
            return {
                ...resetarMovimento(proximo),
                anguloAtual,
                historicoAngulos,
                mensagemStatus: 'Movimento muito lento. Recomece na posição inicial.',
                tipoMensagem: 'aviso',
                tentativaIncorreta: true,
            };
        }
    }

    const anguloAlvo = obterAnguloAlvo(
        proximo.estadoMovimento,
        config.anguloInicial,
        config.anguloFinal,
    );
    proximo.framesConfirmacao = atualizarFramesConfirmacao(
        proximo.framesConfirmacao,
        anguloAtual,
        anguloAlvo,
        config.tolerancia,
    );
    if (proximo.framesConfirmacao < FRAMES_CONFIRMAR_PADRAO) return proximo;

    const { estado, repeticaoCompleta } = validarRepeticao(
        anguloAtual,
        config.anguloInicial,
        config.anguloFinal,
        config.tolerancia,
        proximo.estadoMovimento,
    );
    if (estado === proximo.estadoMovimento) return proximo;

    proximo.estadoMovimento = estado;
    proximo.framesConfirmacao = 0;
    proximo.tipoMensagem = 'normal';

    if (!repeticaoCompleta) {
        proximo.mensagemStatus = estado === ESTADOS.INICIO
            ? 'Posição inicial confirmada. Inicie o movimento.'
            : 'Posição final confirmada. Volte ao início.';
        return proximo;
    }

    const tempoRepeticao = calcularTempoRepeticao(proximo.inicioRepeticaoMs, agoraMs);
    const validacao = validarTempoRepeticao(
        tempoRepeticao,
        config.tempoMinimo,
        config.tempoMaximo,
    );
    if (!validacao.valido) {
        return {
            ...resetarMovimento(proximo),
            anguloAtual,
            historicoAngulos,
            mensagemStatus: validacao.motivo === 'MUITO_RAPIDO'
                ? 'Movimento muito rápido. Tente novamente.'
                : 'Movimento muito lento. Tente novamente.',
            tipoMensagem: 'aviso',
            tentativaIncorreta: true,
        };
    }

    proximo = registrarRepeticaoValida(
        proximo,
        config.repeticoesPorSerie,
        config.totalSeries,
    );

    return {
        ...proximo,
        inicioRepeticaoMs: null,
        tempoRepeticao,
        repeticaoContada: true,
        mensagemStatus: proximo.exercicioConcluido
            ? 'Exercício concluído!'
            : proximo.serieConcluida
                ? `Série ${estadoAtual.serieAtual} concluída!`
                : `Repetição ${proximo.repeticoesRealizadas} concluída!`,
    };
}
