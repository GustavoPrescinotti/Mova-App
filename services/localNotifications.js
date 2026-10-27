// Importa os módulos ou valores indicados: import { Platform } from 'react-native';
import { Platform } from 'react-native';
// Importa os módulos ou valores indicados: import AsyncStorage from '@react-native-async-storage/async-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

// As notificações deste arquivo existem somente no próprio aparelho.
// Nenhum token é enviado para a API e nada é salvo no banco de dados.
// Notificações locais funcionam tanto no Expo Go quanto no build do app.
// Só notificações *push* remotas exigem development build no Expo Go.
// Declara ou atualiza os dados usados por este trecho: let Notifications = null;
let Notifications = null;
// Declara ou atualiza os dados usados por este trecho: let handlerConfigurado = false;
let handlerConfigurado = false;

// Define uma função para agrupar este comportamento: function carregarNotifications() {
function carregarNotifications() {
    // Controla este caminho condicional: if (!Notifications) {
    if (!Notifications) {
        // Atribui o valor calculado a partir desta expressão: Notifications = require('expo-notifications');
        Notifications = require('expo-notifications');
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Controla este caminho condicional: if (Notifications && !handlerConfigurado) {
    if (Notifications && !handlerConfigurado) {
        // Continua a instrução iniciada nas linhas anteriores: Notifications.setNotificationHandler({
        Notifications.setNotificationHandler({
            // Continua a instrução iniciada nas linhas anteriores: handleNotification: async () => ({
            handleNotification: async () => ({
                // Continua a instrução iniciada nas linhas anteriores: shouldShowBanner: true,
                shouldShowBanner: true,
                // Continua a instrução iniciada nas linhas anteriores: shouldShowList: true,
                shouldShowList: true,
                // Continua a instrução iniciada nas linhas anteriores: shouldPlaySound: true,
                shouldPlaySound: true,
                // Continua a instrução iniciada nas linhas anteriores: shouldSetBadge: false,
                shouldSetBadge: false,
            // Fecha a estrutura aberta nas linhas anteriores.
            }),
        // Fecha a estrutura aberta nas linhas anteriores.
        });
        // Atribui o valor calculado a partir desta expressão: handlerConfigurado = true;
        handlerConfigurado = true;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return Notifications;
    return Notifications;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const AVISOS = {
const AVISOS = {
    avaliacao: {
        title: 'Resultado salvo',
        body: 'Sua execução foi registrada no Mova.',
    },
    // Continua a instrução iniciada nas linhas anteriores: atividade: {
    atividade: {
        // Continua a instrução iniciada nas linhas anteriores: title: 'Mova',
        title: 'Mova',
        // Continua a instrução iniciada nas linhas anteriores: body: 'Você possui uma atividade pendente.',
        body: 'Você possui uma atividade pendente.',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: atualizacao: {
    atualizacao: {
        // Continua a instrução iniciada nas linhas anteriores: title: 'Mova',
        title: 'Mova',
        // Continua a instrução iniciada nas linhas anteriores: body: 'Há uma atualização disponível no aplicativo.',
        body: 'Há uma atualização disponível no aplicativo.',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: meta: {
    meta: {
        // Continua a instrução iniciada nas linhas anteriores: title: 'Mova',
        title: 'Mova',
        // Continua a instrução iniciada nas linhas anteriores: body: 'Continue sua sequência de exercícios hoje.',
        body: 'Continue sua sequência de exercícios hoje.',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: consulta: {
    consulta: {
        // Continua a instrução iniciada nas linhas anteriores: title: 'Mova',
        title: 'Mova',
        // Continua a instrução iniciada nas linhas anteriores: body: 'Você possui uma consulta agendada.',
        body: 'Você possui uma consulta agendada.',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: plano: {
    plano: {
        // Continua a instrução iniciada nas linhas anteriores: title: 'Mova',
        title: 'Mova',
        // Continua a instrução iniciada nas linhas anteriores: body: 'Seu plano possui atualizações. Abra o Mova para conferir.',
        body: 'Seu plano possui atualizações. Abra o Mova para conferir.',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
};

// Declara ou atualiza os dados usados por este trecho: const TIPOS_AGENDADOS_PELO_MOVA = new Set([
const TIPOS_AGENDADOS_PELO_MOVA = new Set([
    // Continua a instrução iniciada nas linhas anteriores: 'lembrete_diario_exercicios',
    'lembrete_diario_exercicios',
    // Continua a instrução iniciada nas linhas anteriores: 'lembrete_meta_diaria',
    'lembrete_meta_diaria',
    // Continua a instrução iniciada nas linhas anteriores: 'lembrete_consulta',
    'lembrete_consulta',
// Fecha a estrutura aberta nas linhas anteriores.
]);
// Declara ou atualiza os dados usados por este trecho: const ASSINATURA_PLANO_KEY = '@mova:assinatura_plano_local';
const ASSINATURA_PLANO_KEY = '@mova:assinatura_plano_local';

// Prepara o aparelho para receber avisos locais. A recusa da permissão não
// impede o uso do aplicativo.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function prepararNotificacoesLocais() {
export async function prepararNotificacoesLocais() {
    // Declara ou atualiza os dados usados por este trecho: const notifications = carregarNotifications();
    const notifications = carregarNotifications();
    // Controla este caminho condicional: if (Platform.OS === 'web' || !notifications) return false;
    if (Platform.OS === 'web' || !notifications) return false;

    // Controla este caminho condicional: if (Platform.OS === 'android') {
    if (Platform.OS === 'android') {
        // Aguarda a conclusão da operação assíncrona: await notifications.setNotificationChannelAsync('default', {
        await notifications.setNotificationChannelAsync('default', {
            // Continua a instrução iniciada nas linhas anteriores: name: 'Lembretes do Mova',
            name: 'Lembretes do Mova',
            // Continua a instrução iniciada nas linhas anteriores: importance: notifications.AndroidImportance.DEFAULT,
            importance: notifications.AndroidImportance.DEFAULT,
        // Fecha a estrutura aberta nas linhas anteriores.
        });
        // Resultados concluídos merecem aviso visível no momento em que são
        // salvos. Um canal próprio evita depender da preferência mais baixa
        // que o Android possa ter guardado para os lembretes gerais.
        await notifications.setNotificationChannelAsync('resultados', {
            name: 'Resultados de exercícios',
            importance: notifications.AndroidImportance.HIGH,
            vibrationPattern: [0, 250, 180, 250],
            // Sem `sound`, o Android usa o som padrão do sistema. A string
            // "default" é tratada pelo Expo como o nome de um arquivo customizado.
        });
        await notifications.setNotificationChannelAsync('vagas', {
            name: 'Vagas da lista de espera',
            importance: notifications.AndroidImportance.HIGH,
            vibrationPattern: [0, 250, 180, 250],
        });
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: const permissaoAtual = await notifications.getPermissionsAsync();
    const permissaoAtual = await notifications.getPermissionsAsync();
    // Declara ou atualiza os dados usados por este trecho: let status = permissaoAtual.status;
    let status = permissaoAtual.status;

    // Controla este caminho condicional: if (status !== 'granted') {
    if (status !== 'granted') {
        // Define uma função para agrupar este comportamento: status = (await notifications.requestPermissionsAsync()).status;
        status = (await notifications.requestPermissionsAsync()).status;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return status === 'granted';
    return status === 'granted';
// Fecha a estrutura aberta nas linhas anteriores.
}

// Cria um aviso imediato apenas no dispositivo que está usando o app.
// Use "atividade" para lembretes de exercício e "atualizacao" para avisos
// internos do aplicativo.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function mostrarAvisoLocal(tipo = 'atividade') {
export async function mostrarAvisoLocal(tipo = 'atividade') {
    // Declara ou atualiza os dados usados por este trecho: const permitido = await prepararNotificacoesLocais();
    const permitido = await prepararNotificacoesLocais();
    // Controla este caminho condicional: if (!permitido) return null;
    if (!permitido) return null;

    // Declara ou atualiza os dados usados por este trecho: const aviso = AVISOS[tipo] || AVISOS.atualizacao;
    const aviso = AVISOS[tipo] || AVISOS.atualizacao;
    // Devolve o resultado desta função: return Notifications.scheduleNotificationAsync({
    return Notifications.scheduleNotificationAsync({
        // Continua a instrução iniciada nas linhas anteriores: content: {
        content: {
            // Continua a instrução iniciada nas linhas anteriores: ...aviso,
            ...aviso,
            // Continua a instrução iniciada nas linhas anteriores: sound: true,
            sound: true,
            // O Android usa o canal de alta prioridade para a confirmação de
            // resultado; os demais avisos permanecem no canal de lembretes.
            ...(Platform.OS === 'android' && tipo === 'avaliacao' ? { channelId: 'resultados' } : {}),
            // Continua a instrução iniciada nas linhas anteriores: data: { tipo },
            data: { tipo },
        // Fecha a estrutura aberta nas linhas anteriores.
        },
        // Continua a instrução iniciada nas linhas anteriores: trigger: null,
        trigger: null,
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

export async function mostrarAvisoVaga(oferta, fisioterapeuta, idVinculo) {
    if (!await prepararNotificacoesLocais()) return null;
    const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(oferta.data || '');
    const data = partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : oferta.data;
    return Notifications.scheduleNotificationAsync({
        content: {
            title: 'Surgiu uma vaga no Mova',
            body: `${fisioterapeuta}: ${data} às ${oferta.hora}. R$ ${Number(oferta.valor).toFixed(2).replace('.', ',')}. Abra a lista de espera para aceitar.`,
            sound: true,
            ...(Platform.OS === 'android' ? { channelId: 'vagas' } : {}),
            data: { tipo: 'vaga_espera', id_vinculo: idVinculo },
        },
        trigger: null,
    });
}

// Agenda um lembrete diário no próprio aparelho do paciente. Antes de criar
// outro, remove o lembrete local anterior para não gerar notificações iguais.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function agendarLembreteDiarioDeExercicios(hora = 9, minuto = 0) {
export async function agendarLembreteDiarioDeExercicios(hora = 9, minuto = 0) {
    // Declara ou atualiza os dados usados por este trecho: const permitido = await prepararNotificacoesLocais();
    const permitido = await prepararNotificacoesLocais();
    // Controla este caminho condicional: if (!permitido) return null;
    if (!permitido) return null;

    // Declara ou atualiza os dados usados por este trecho: const agendadas = await Notifications.getAllScheduledNotificationsAsync();
    const agendadas = await Notifications.getAllScheduledNotificationsAsync();
    // Declara ou atualiza os dados usados por este trecho: const lembretesAnteriores = agendadas.filter((notificacao) => (
    const lembretesAnteriores = agendadas.filter((notificacao) => (
        // Continua a instrução iniciada nas linhas anteriores: notificacao.content.data?.tipo === 'lembrete_diario_exercicios'
        notificacao.content.data?.tipo === 'lembrete_diario_exercicios'
    // Fecha a estrutura aberta nas linhas anteriores.
    ));

    // Aguarda a conclusão da operação assíncrona: await Promise.all(
    await Promise.all(
        // Continua a instrução iniciada nas linhas anteriores: lembretesAnteriores.map((notificacao) => (
        lembretesAnteriores.map((notificacao) => (
            // Continua a instrução iniciada nas linhas anteriores: Notifications.cancelScheduledNotificationAsync(notificacao.identifier)
            Notifications.cancelScheduledNotificationAsync(notificacao.identifier)
        // Fecha a estrutura aberta nas linhas anteriores.
        )),
    // Fecha a estrutura aberta nas linhas anteriores.
    );

    // Devolve o resultado desta função: return Notifications.scheduleNotificationAsync({
    return Notifications.scheduleNotificationAsync({
        // Continua a instrução iniciada nas linhas anteriores: content: {
        content: {
            // Continua a instrução iniciada nas linhas anteriores: ...AVISOS.atividade,
            ...AVISOS.atividade,
            // Continua a instrução iniciada nas linhas anteriores: sound: true,
            sound: true,
            // Continua a instrução iniciada nas linhas anteriores: data: { tipo: 'lembrete_diario_exercicios' },
            data: { tipo: 'lembrete_diario_exercicios' },
        // Fecha a estrutura aberta nas linhas anteriores.
        },
        // Continua a instrução iniciada nas linhas anteriores: trigger: {
        trigger: {
            // Continua a instrução iniciada nas linhas anteriores: type: Notifications.SchedulableTriggerInputTypes.DAILY,
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            // Continua a instrução iniciada nas linhas anteriores: hour: hora,
            hour: hora,
            // Continua a instrução iniciada nas linhas anteriores: minute: minuto,
            minute: minuto,
            // Continua a instrução iniciada nas linhas anteriores: channelId: 'default',
            channelId: 'default',
        // Fecha a estrutura aberta nas linhas anteriores.
        },
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function criarAssinaturaDoPlano(exercicios = []) {
function criarAssinaturaDoPlano(exercicios = []) {
    // Comparamos todos os parâmetros que mudam a execução, inclusive a
    // dificuldade e os limites individuais. Assim, essas alterações também
    // geram o aviso local de atualização do plano.
    // Devolve o resultado desta função: return JSON.stringify(
    return JSON.stringify(
        // Continua a instrução iniciada nas linhas anteriores: exercicios.map((exercicio) => ({
        exercicios.map((exercicio) => ({
            // Continua a instrução iniciada nas linhas anteriores: id: exercicio.id_exercicio,
            id: exercicio.id_exercicio,
            // Continua a instrução iniciada nas linhas anteriores: series: exercicio.series,
            series: exercicio.series,
            // Continua a instrução iniciada nas linhas anteriores: repeticoes: exercicio.repeticoes,
            repeticoes: exercicio.repeticoes,
            // Continua a instrução iniciada nas linhas anteriores: tempo: exercicio.tempo,
            tempo: exercicio.tempo,
            // Continua a instrução iniciada nas linhas anteriores: dificuldade: exercicio.dificuldade,
            dificuldade: exercicio.dificuldade,
            // Continua a instrução iniciada nas linhas anteriores: intervalo: exercicio.intervalo,
            intervalo: exercicio.intervalo,
            // Continua a instrução iniciada nas linhas anteriores: angulo_minimo: exercicio.angulo_minimo,
            angulo_minimo: exercicio.angulo_minimo,
            // Continua a instrução iniciada nas linhas anteriores: angulo_maximo: exercicio.angulo_maximo,
            angulo_maximo: exercicio.angulo_maximo,
            // Continua a instrução iniciada nas linhas anteriores: tempo_minimo: exercicio.tempo_minimo,
            tempo_minimo: exercicio.tempo_minimo,
            // Continua a instrução iniciada nas linhas anteriores: tempo_maximo: exercicio.tempo_maximo,
            tempo_maximo: exercicio.tempo_maximo,
            // Continua a instrução iniciada nas linhas anteriores: criterios: exercicio.criterios,
            criterios: exercicio.criterios,
            // Continua a instrução iniciada nas linhas anteriores: parametros_visao: exercicio.parametros_visao,
            parametros_visao: exercicio.parametros_visao,
        // Continua a instrução iniciada nas linhas anteriores: })).sort((a, b) => String(a.id).localeCompare(String(b.id))),
        })).sort((a, b) => String(a.id).localeCompare(String(b.id))),
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function criarDataDaSessao(data, hora) {
function criarDataDaSessao(data, hora) {
    // Controla este caminho condicional: if (!data || !hora) return null;
    if (!data || !hora) return null;
    // Declara ou atualiza os dados usados por este trecho: const [ano, mes, dia] = String(data).split('-').map(Number);
    const [ano, mes, dia] = String(data).split('-').map(Number);
    // Declara ou atualiza os dados usados por este trecho: const [horas, minutos] = String(hora).split(':').map(Number);
    const [horas, minutos] = String(hora).split(':').map(Number);
    // Declara ou atualiza os dados usados por este trecho: const resultado = new Date(ano, mes - 1, dia, horas, minutos, 0);
    const resultado = new Date(ano, mes - 1, dia, horas, minutos, 0);
    // Devolve o resultado desta função: return Number.isNaN(resultado.getTime()) ? null : resultado;
    return Number.isNaN(resultado.getTime()) ? null : resultado;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: async function cancelarLembretesGerenciadosPeloMova() {
async function cancelarLembretesGerenciadosPeloMova() {
    // Declara ou atualiza os dados usados por este trecho: const agendadas = await Notifications.getAllScheduledNotificationsAsync();
    const agendadas = await Notifications.getAllScheduledNotificationsAsync();
    // Declara ou atualiza os dados usados por este trecho: const lembretesDoMova = agendadas.filter((notificacao) => (
    const lembretesDoMova = agendadas.filter((notificacao) => (
        // Continua a instrução iniciada nas linhas anteriores: TIPOS_AGENDADOS_PELO_MOVA.has(notificacao.content.data?.tipo)
        TIPOS_AGENDADOS_PELO_MOVA.has(notificacao.content.data?.tipo)
    // Fecha a estrutura aberta nas linhas anteriores.
    ));

    // Aguarda a conclusão da operação assíncrona: await Promise.all(
    await Promise.all(
        // Continua a instrução iniciada nas linhas anteriores: lembretesDoMova.map((notificacao) => (
        lembretesDoMova.map((notificacao) => (
            // Continua a instrução iniciada nas linhas anteriores: Notifications.cancelScheduledNotificationAsync(notificacao.identifier)
            Notifications.cancelScheduledNotificationAsync(notificacao.identifier)
        // Fecha a estrutura aberta nas linhas anteriores.
        )),
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: async function agendarLembreteDiario(tipo, hora, minuto) {
async function agendarLembreteDiario(tipo, hora, minuto) {
    // Devolve o resultado desta função: return Notifications.scheduleNotificationAsync({
    return Notifications.scheduleNotificationAsync({
        // Continua a instrução iniciada nas linhas anteriores: content: {
        content: {
            // Continua a instrução iniciada nas linhas anteriores: ...AVISOS[tipo],
            ...AVISOS[tipo],
            // Continua a instrução iniciada nas linhas anteriores: sound: true,
            sound: true,
            // Continua a instrução iniciada nas linhas anteriores: data: { tipo },
            data: { tipo },
        // Fecha a estrutura aberta nas linhas anteriores.
        },
        // Continua a instrução iniciada nas linhas anteriores: trigger: {
        trigger: {
            // Continua a instrução iniciada nas linhas anteriores: type: Notifications.SchedulableTriggerInputTypes.DAILY,
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            // Continua a instrução iniciada nas linhas anteriores: hour: hora,
            hour: hora,
            // Continua a instrução iniciada nas linhas anteriores: minute: minuto,
            minute: minuto,
            // Continua a instrução iniciada nas linhas anteriores: channelId: 'default',
            channelId: 'default',
        // Fecha a estrutura aberta nas linhas anteriores.
        },
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Sincroniza os lembretes locais a partir da dashboard já carregada pelo app.
// Não faz chamada para API, não envia token e não grava nada no banco de dados.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function sincronizarLembretesDoPaciente(dashboard) {
export async function sincronizarLembretesDoPaciente(dashboard) {
    // Declara ou atualiza os dados usados por este trecho: const permitido = await prepararNotificacoesLocais();
    const permitido = await prepararNotificacoesLocais();
    // Controla este caminho condicional: if (!permitido || !dashboard) return;
    if (!permitido || !dashboard) return;

    // Declara ou atualiza os dados usados por este trecho: const exercicios = Array.isArray(dashboard.exercicios) ? dashboard.exercicios : [];
    const exercicios = Array.isArray(dashboard.exercicios) ? dashboard.exercicios : [];
    // Declara ou atualiza os dados usados por este trecho: const assinaturaAtual = criarAssinaturaDoPlano(exercicios);
    const assinaturaAtual = criarAssinaturaDoPlano(exercicios);
    // Declara ou atualiza os dados usados por este trecho: const assinaturaAnterior = await AsyncStorage.getItem(ASSINATURA_PLANO_KEY);
    const assinaturaAnterior = await AsyncStorage.getItem(ASSINATURA_PLANO_KEY);

    // A primeira leitura apenas memoriza o plano. Nas próximas, avisa se o
    // fisioterapeuta tiver alterado exercícios ou parâmetros.
    // Controla este caminho condicional: if (assinaturaAnterior && assinaturaAnterior !== assinaturaAtual) {
    if (assinaturaAnterior && assinaturaAnterior !== assinaturaAtual) {
        // Aguarda a conclusão da operação assíncrona: await mostrarAvisoLocal('plano');
        await mostrarAvisoLocal('plano');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Aguarda a conclusão da operação assíncrona: await AsyncStorage.setItem(ASSINATURA_PLANO_KEY, assinaturaAtual);
    await AsyncStorage.setItem(ASSINATURA_PLANO_KEY, assinaturaAtual);

    // Aguarda a conclusão da operação assíncrona: await cancelarLembretesGerenciadosPeloMova();
    await cancelarLembretesGerenciadosPeloMova();

    // Controla este caminho condicional: if (exercicios.length > 0) {
    if (exercicios.length > 0) {
        // Aguarda a conclusão da operação assíncrona: await agendarLembreteDiario('atividade', 9, 0);
        await agendarLembreteDiario('atividade', 9, 0);
        // Aguarda a conclusão da operação assíncrona: await agendarLembreteDiario('meta', 18, 0);
        await agendarLembreteDiario('meta', 18, 0);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: const sessoes = Array.isArray(dashboard.proximas_sessoes)
    const sessoes = Array.isArray(dashboard.proximas_sessoes)
        // Continua a instrução iniciada nas linhas anteriores: ? dashboard.proximas_sessoes
        ? dashboard.proximas_sessoes
        // Continua a instrução iniciada nas linhas anteriores: : [];
        : [];

    // Aguarda a conclusão da operação assíncrona: await Promise.all(sessoes.map(async (sessao) => {
    await Promise.all(sessoes.map(async (sessao) => {
        // Declara ou atualiza os dados usados por este trecho: const horarioDaSessao = criarDataDaSessao(sessao.data, sessao.hora);
        const horarioDaSessao = criarDataDaSessao(sessao.data, sessao.hora);
        // Controla este caminho condicional: if (!horarioDaSessao) return;
        if (!horarioDaSessao) return;

        // Declara ou atualiza os dados usados por este trecho: const lembrete = new Date(horarioDaSessao.getTime() - (60 * 60 * 1000));
        const lembrete = new Date(horarioDaSessao.getTime() - (60 * 60 * 1000));
        // Controla este caminho condicional: if (lembrete <= new Date()) return;
        if (lembrete <= new Date()) return;

        // Aguarda a conclusão da operação assíncrona: await Notifications.scheduleNotificationAsync({
        await Notifications.scheduleNotificationAsync({
            // Continua a instrução iniciada nas linhas anteriores: content: {
            content: {
                // Continua a instrução iniciada nas linhas anteriores: ...AVISOS.consulta,
                ...AVISOS.consulta,
                // Continua a instrução iniciada nas linhas anteriores: sound: true,
                sound: true,
                // Continua a instrução iniciada nas linhas anteriores: data: { tipo: 'lembrete_consulta' },
                data: { tipo: 'lembrete_consulta' },
            // Fecha a estrutura aberta nas linhas anteriores.
            },
            // Expo Notifications exige que os agendamentos por data declarem o tipo do gatilho.
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: lembrete,
                channelId: 'default',
            },
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Fecha a estrutura aberta nas linhas anteriores.
    }));
// Fecha a estrutura aberta nas linhas anteriores.
}
