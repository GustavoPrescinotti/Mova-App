import { isRunningInExpoGo } from 'expo';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// As notificações deste arquivo existem somente no próprio aparelho.
// Nenhum token é enviado para a API e nada é salvo no banco de dados.
// Carrega o módulo apenas fora do Expo Go. No Android, o Expo Go lança um
// erro ao avaliar o registro interno de tokens remotos durante o import,
// mesmo quando o app usa somente notificações locais.
let Notifications = null;
let handlerConfigurado = false;

function carregarNotifications() {
    if (!Notifications && !isRunningInExpoGo()) {
        Notifications = require('expo-notifications');
    }

    if (Notifications && !handlerConfigurado) {
        Notifications.setNotificationHandler({
            handleNotification: async () => ({
                shouldShowBanner: true,
                shouldShowList: true,
                shouldPlaySound: true,
                shouldSetBadge: false,
            }),
        });
        handlerConfigurado = true;
    }

    return Notifications;
}

const AVISOS = {
    atividade: {
        title: 'Mova',
        body: 'Você possui uma atividade pendente.',
    },
    atualizacao: {
        title: 'Mova',
        body: 'Há uma atualização disponível no aplicativo.',
    },
    meta: {
        title: 'Mova',
        body: 'Continue sua sequência de exercícios hoje.',
    },
    consulta: {
        title: 'Mova',
        body: 'Você possui uma consulta agendada.',
    },
    plano: {
        title: 'Mova',
        body: 'Seu plano possui atualizações. Abra o Mova para conferir.',
    },
};

const TIPOS_AGENDADOS_PELO_MOVA = new Set([
    'lembrete_diario_exercicios',
    'lembrete_meta_diaria',
    'lembrete_consulta',
]);
const ASSINATURA_PLANO_KEY = '@mova:assinatura_plano_local';

// Prepara o aparelho para receber avisos locais. A recusa da permissão não
// impede o uso do aplicativo.
export async function prepararNotificacoesLocais() {
    const notifications = carregarNotifications();
    if (Platform.OS === 'web' || !notifications) return false;

    if (Platform.OS === 'android') {
        await notifications.setNotificationChannelAsync('default', {
            name: 'Lembretes do Mova',
            importance: notifications.AndroidImportance.DEFAULT,
        });
    }

    const permissaoAtual = await notifications.getPermissionsAsync();
    let status = permissaoAtual.status;

    if (status !== 'granted') {
        status = (await notifications.requestPermissionsAsync()).status;
    }

    return status === 'granted';
}

// Cria um aviso imediato apenas no dispositivo que está usando o app.
// Use "atividade" para lembretes de exercício e "atualizacao" para avisos
// internos do aplicativo.
export async function mostrarAvisoLocal(tipo = 'atividade') {
    const permitido = await prepararNotificacoesLocais();
    if (!permitido) return null;

    const aviso = AVISOS[tipo] || AVISOS.atualizacao;
    return Notifications.scheduleNotificationAsync({
        content: {
            ...aviso,
            sound: true,
            data: { tipo },
        },
        trigger: null,
    });
}

// Agenda um lembrete diário no próprio aparelho do paciente. Antes de criar
// outro, remove o lembrete local anterior para não gerar notificações iguais.
export async function agendarLembreteDiarioDeExercicios(hora = 9, minuto = 0) {
    const permitido = await prepararNotificacoesLocais();
    if (!permitido) return null;

    const agendadas = await Notifications.getAllScheduledNotificationsAsync();
    const lembretesAnteriores = agendadas.filter((notificacao) => (
        notificacao.content.data?.tipo === 'lembrete_diario_exercicios'
    ));

    await Promise.all(
        lembretesAnteriores.map((notificacao) => (
            Notifications.cancelScheduledNotificationAsync(notificacao.identifier)
        )),
    );

    return Notifications.scheduleNotificationAsync({
        content: {
            ...AVISOS.atividade,
            sound: true,
            data: { tipo: 'lembrete_diario_exercicios' },
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour: hora,
            minute: minuto,
            channelId: 'default',
        },
    });
}

function criarAssinaturaDoPlano(exercicios = []) {
    // Comparamos todos os parâmetros que mudam a execução, inclusive a
    // dificuldade e os limites individuais. Assim, essas alterações também
    // geram o aviso local de atualização do plano.
    return JSON.stringify(
        exercicios.map((exercicio) => ({
            id: exercicio.id_exercicio,
            series: exercicio.series,
            repeticoes: exercicio.repeticoes,
            tempo: exercicio.tempo,
            dificuldade: exercicio.dificuldade,
            intervalo: exercicio.intervalo,
            angulo_minimo: exercicio.angulo_minimo,
            angulo_maximo: exercicio.angulo_maximo,
            tempo_minimo: exercicio.tempo_minimo,
            tempo_maximo: exercicio.tempo_maximo,
            criterios: exercicio.criterios,
            parametros_visao: exercicio.parametros_visao,
        })).sort((a, b) => String(a.id).localeCompare(String(b.id))),
    );
}

function criarDataDaSessao(data, hora) {
    if (!data || !hora) return null;
    const [ano, mes, dia] = String(data).split('-').map(Number);
    const [horas, minutos] = String(hora).split(':').map(Number);
    const resultado = new Date(ano, mes - 1, dia, horas, minutos, 0);
    return Number.isNaN(resultado.getTime()) ? null : resultado;
}

async function cancelarLembretesGerenciadosPeloMova() {
    const agendadas = await Notifications.getAllScheduledNotificationsAsync();
    const lembretesDoMova = agendadas.filter((notificacao) => (
        TIPOS_AGENDADOS_PELO_MOVA.has(notificacao.content.data?.tipo)
    ));

    await Promise.all(
        lembretesDoMova.map((notificacao) => (
            Notifications.cancelScheduledNotificationAsync(notificacao.identifier)
        )),
    );
}

async function agendarLembreteDiario(tipo, hora, minuto) {
    return Notifications.scheduleNotificationAsync({
        content: {
            ...AVISOS[tipo],
            sound: true,
            data: { tipo },
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour: hora,
            minute: minuto,
            channelId: 'default',
        },
    });
}

// Sincroniza os lembretes locais a partir da dashboard já carregada pelo app.
// Não faz chamada para API, não envia token e não grava nada no banco de dados.
export async function sincronizarLembretesDoPaciente(dashboard) {
    const permitido = await prepararNotificacoesLocais();
    if (!permitido || !dashboard) return;

    const exercicios = Array.isArray(dashboard.exercicios) ? dashboard.exercicios : [];
    const assinaturaAtual = criarAssinaturaDoPlano(exercicios);
    const assinaturaAnterior = await AsyncStorage.getItem(ASSINATURA_PLANO_KEY);

    // A primeira leitura apenas memoriza o plano. Nas próximas, avisa se o
    // fisioterapeuta tiver alterado exercícios ou parâmetros.
    if (assinaturaAnterior && assinaturaAnterior !== assinaturaAtual) {
        await mostrarAvisoLocal('plano');
    }
    await AsyncStorage.setItem(ASSINATURA_PLANO_KEY, assinaturaAtual);

    await cancelarLembretesGerenciadosPeloMova();

    if (exercicios.length > 0) {
        await agendarLembreteDiario('atividade', 9, 0);
        await agendarLembreteDiario('meta', 18, 0);
    }

    const sessoes = Array.isArray(dashboard.proximas_sessoes)
        ? dashboard.proximas_sessoes
        : [];

    await Promise.all(sessoes.map(async (sessao) => {
        const horarioDaSessao = criarDataDaSessao(sessao.data, sessao.hora);
        if (!horarioDaSessao) return;

        const lembrete = new Date(horarioDaSessao.getTime() - (60 * 60 * 1000));
        if (lembrete <= new Date()) return;

        await Notifications.scheduleNotificationAsync({
            content: {
                ...AVISOS.consulta,
                sound: true,
                data: { tipo: 'lembrete_consulta' },
            },
            trigger: lembrete,
        });
    }));
}
