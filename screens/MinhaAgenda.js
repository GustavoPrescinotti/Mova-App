// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import React, { useCallback, useState } from 'react';
import React, { useCallback, useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: Linking,
    Linking,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
// Importa os módulos ou valores indicados: import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
// Importa os módulos ou valores indicados: import { getPatientDashboard } from '../services/dashboard/getPatientDashboard';
import { getPatientDashboard } from '../services/dashboard/getPatientDashboard';
// Importa os módulos ou valores indicados: import { sincronizarLembretesDoPaciente } from '../services/localNotifications';
import { sincronizarLembretesDoPaciente } from '../services/localNotifications';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: aceitarVaga, cancelarConsulta, confirmarConsulta, entrarNaFila,
    aceitarVaga, cancelarConsulta, confirmarConsulta, entrarNaFila,
    // Continua a instrução iniciada nas linhas anteriores: minhaFila, minhasConsultas, reagendarConsulta, sairDaFila,
    minhaFila, minhasConsultas, reagendarConsulta, sairDaFila,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/sprintMobile';
} from '../services/sprintMobile';

// Define uma função para agrupar este comportamento: function Acao({ texto, onPress, secondary = false }) {
function Acao({ texto, onPress, secondary = false }) {
    // Devolve o resultado desta função: return (
    return (
        <Pressable onPress={onPress} style={[styles.botao, secondary && styles.secundario]}>
            <Text style={[styles.textoBotao, secondary && styles.textoSecundario]}>{texto}</Text>
        </Pressable>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function dataBrasileira(dataISO) {
function dataBrasileira(dataISO) {
    // Declara ou atualiza os dados usados por este trecho: const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dataISO || '');
    const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dataISO || '');
    // Devolve o resultado desta função: return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : dataISO;
    return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : dataISO;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function mascararData(valor) {
function mascararData(valor) {
    // Declara ou atualiza os dados usados por este trecho: const numeros = valor.replace(/\D/g, '').slice(0, 8);
    const numeros = valor.replace(/\D/g, '').slice(0, 8);
    // Devolve o resultado desta função: return [numeros.slice(0, 2), numeros.slice(2, 4), numeros.slice(4)]
    return [numeros.slice(0, 2), numeros.slice(2, 4), numeros.slice(4)]
        // Continua a instrução iniciada nas linhas anteriores: .filter(Boolean).join('/');
        .filter(Boolean).join('/');
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function mascararHora(valor) {
function mascararHora(valor) {
    // Declara ou atualiza os dados usados por este trecho: const numeros = valor.replace(/\D/g, '').slice(0, 4);
    const numeros = valor.replace(/\D/g, '').slice(0, 4);
    // Devolve o resultado desta função: return [numeros.slice(0, 2), numeros.slice(2)].filter(Boolean).join(':');
    return [numeros.slice(0, 2), numeros.slice(2)].filter(Boolean).join(':');
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function dataParaAPI(valor) {
function dataParaAPI(valor) {
    // Declara ou atualiza os dados usados por este trecho: const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor);
    const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor);
    // Controla este caminho condicional: if (!partes) return null;
    if (!partes) return null;
    // Declara ou atualiza os dados usados por este trecho: const dia = Number(partes[1]);
    const dia = Number(partes[1]);
    // Declara ou atualiza os dados usados por este trecho: const mes = Number(partes[2]);
    const mes = Number(partes[2]);
    // Declara ou atualiza os dados usados por este trecho: const ano = Number(partes[3]);
    const ano = Number(partes[3]);
    // Declara ou atualiza os dados usados por este trecho: const data = new Date(ano, mes - 1, dia);
    const data = new Date(ano, mes - 1, dia);
    // Controla este caminho condicional: if (data.getFullYear() !== ano || data.getMonth() !== mes - 1 || data.getDate() !== dia) {
    if (data.getFullYear() !== ano || data.getMonth() !== mes - 1 || data.getDate() !== dia) {
        // Devolve o resultado desta função: return null;
        return null;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return `${partes[3]}-${partes[2]}-${partes[1]}`;
    return `${partes[3]}-${partes[2]}-${partes[1]}`;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function linkGoogleAgenda(consulta) {
function linkGoogleAgenda(consulta) {
    // Declara ou atualiza os dados usados por este trecho: const [ano, mes, dia] = consulta.data.split('-').map(Number);
    const [ano, mes, dia] = consulta.data.split('-').map(Number);
    // Declara ou atualiza os dados usados por este trecho: const [horas, minutos] = consulta.hora.split(':').map(Number);
    const [horas, minutos] = consulta.hora.split(':').map(Number);
    // Declara ou atualiza os dados usados por este trecho: const duracao = Number(consulta.duracao);
    const duracao = Number(consulta.duracao);
    // Controla este caminho condicional: if (!ano || !mes || !dia || !Number.isFinite(horas) || !Number.isFinite(minutos) || !duracao) {
    if (!ano || !mes || !dia || !Number.isFinite(horas) || !Number.isFinite(minutos) || !duracao) {
        // Devolve o resultado desta função: return null;
        return null;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // A API guarda o horário local de São Paulo. UTC é usado aqui apenas
    // para somar a duração sem depender do fuso configurado no aparelho.
    // Declara ou atualiza os dados usados por este trecho: const inicio = new Date(Date.UTC(ano, mes - 1, dia, horas, minutos));
    const inicio = new Date(Date.UTC(ano, mes - 1, dia, horas, minutos));
    // Declara ou atualiza os dados usados por este trecho: const fim = new Date(inicio.getTime() + duracao * 60_000);
    const fim = new Date(inicio.getTime() + duracao * 60_000);
    // Declara ou atualiza os dados usados por este trecho: const formatar = (valor) => valor.toISOString().replace(/[-:]/g, '').slice(0, 15);
    const formatar = (valor) => valor.toISOString().replace(/[-:]/g, '').slice(0, 15);
    // Declara ou atualiza os dados usados por este trecho: const parametros = [
    const parametros = [
        // Continua a instrução iniciada nas linhas anteriores: 'action=TEMPLATE',
        'action=TEMPLATE',
        // Continua a instrução iniciada nas linhas anteriores: `text=${encodeURIComponent('Sessão de fisioterapia - Mova')}`,
        `text=${encodeURIComponent('Sessão de fisioterapia - Mova')}`,
        // Continua a instrução iniciada nas linhas anteriores: `dates=${formatar(inicio)}/${formatar(fim)}`,
        `dates=${formatar(inicio)}/${formatar(fim)}`,
        // Continua a instrução iniciada nas linhas anteriores: 'ctz=America%2FSao_Paulo',
        'ctz=America%2FSao_Paulo',
        // Continua a instrução iniciada nas linhas anteriores: `details=${encodeURIComponent(`Sessão com ${consulta.fisioterapeuta}.`)}`,
        `details=${encodeURIComponent(`Sessão com ${consulta.fisioterapeuta}.`)}`,
    // Fecha a estrutura aberta nas linhas anteriores.
    ];
    // Devolve o resultado desta função: return `https://calendar.google.com/calendar/render?${parametros.join('&')}`;
    return `https://calendar.google.com/calendar/render?${parametros.join('&')}`;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function MinhaAgenda({ navigation }) {
export default function MinhaAgenda({ navigation }) {
    // Declara ou atualiza os dados usados por este trecho: const [consultas, setConsultas] = useState([]);
    const [consultas, setConsultas] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [vinculos, setVinculos] = useState([]);
    const [vinculos, setVinculos] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [carregando, setCarregando] = useState(true);
    const [carregando, setCarregando] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [erro, setErro] = useState('');
    const [erro, setErro] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [editando, setEditando] = useState(null);
    const [editando, setEditando] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [data, setData] = useState('');
    const [data, setData] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [hora, setHora] = useState('');
    const [hora, setHora] = useState('');

    // Declara ou atualiza os dados usados por este trecho: const carregar = useCallback(async () => {
    const carregar = useCallback(async () => {
        // Continua a instrução iniciada nas linhas anteriores: setCarregando(true);
        setCarregando(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const [agenda, fila] = await Promise.all([minhasConsultas(), minhaFila()]);
            const [agenda, fila] = await Promise.all([minhasConsultas(), minhaFila()]);
            // Continua a instrução iniciada nas linhas anteriores: setConsultas(agenda.consultas || []);
            setConsultas(agenda.consultas || []);
            // Continua a instrução iniciada nas linhas anteriores: setVinculos(fila.vinculos || []);
            setVinculos(fila.vinculos || []);
            // Continua a instrução iniciada nas linhas anteriores: setErro('');
            setErro('');
            // Devolve o resultado desta função: return true;
            return true;
        // Continua a instrução iniciada nas linhas anteriores: } catch (falha) {
        } catch (falha) {
            // Continua a instrução iniciada nas linhas anteriores: setErro(falha.message);
            setErro(falha.message);
            // Devolve o resultado desta função: return false;
            return false;
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(false);
            setCarregando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => { carregar(); }, [carregar]));
    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    // Define uma função para agrupar este comportamento: async function executar(operacao, mensagem, atualizarLocal) {
    async function executar(operacao, mensagem, atualizarLocal) {
        // Declara ou atualiza os dados usados por este trecho: let resultado;
        let resultado;
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Atribui o valor calculado a partir desta expressão: resultado = await operacao();
            resultado = await operacao();
        // Continua a instrução iniciada nas linhas anteriores: } catch (falha) {
        } catch (falha) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível concluir', falha.message);
            Alert.alert('Não foi possível concluir', falha.message);
            // Devolve o resultado desta função: return false;
            return false;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: atualizarLocal?.(resultado);
        atualizarLocal?.(resultado);
        // Declara ou atualiza os dados usados por este trecho: const listaAtualizada = await carregar();
        const listaAtualizada = await carregar();
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Atualiza os lembretes locais depois de confirmar, cancelar ou mudar horário.
            // Declara ou atualiza os dados usados por este trecho: const resumo = await getPatientDashboard();
            const resumo = await getPatientDashboard();
            // Aguarda a conclusão da operação assíncrona: await sincronizarLembretesDoPaciente(resumo);
            await sincronizarLembretesDoPaciente(resumo);
        // Continua a instrução iniciada nas linhas anteriores: } catch {
        } catch {
            // Falha dos lembretes não desfaz a ação salva na agenda.
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: listaAtualizada ? 'Pronto' : 'Alteração salva',
            listaAtualizada ? 'Pronto' : 'Alteração salva',
            // Continua a instrução iniciada nas linhas anteriores: listaAtualizada ? mensagem : `${mensagem} Não foi possível atualizar a lista. Toque em Tentar novamente.`,
            listaAtualizada ? mensagem : `${mensagem} Não foi possível atualizar a lista. Toque em Tentar novamente.`,
        // Fecha a estrutura aberta nas linhas anteriores.
        );
        // Devolve o resultado desta função: return true;
        return true;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: async function abrirGoogleAgenda(consulta) {
    async function abrirGoogleAgenda(consulta) {
        // Declara ou atualiza os dados usados por este trecho: const link = linkGoogleAgenda(consulta);
        const link = linkGoogleAgenda(consulta);
        // Controla este caminho condicional: if (!link) {
        if (!link) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Horário inválido', 'Não foi possível montar o convite desta consulta.');
            Alert.alert('Horário inválido', 'Não foi possível montar o convite desta consulta.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Aguarda a conclusão da operação assíncrona: await Linking.openURL(link);
            await Linking.openURL(link);
        // Continua a instrução iniciada nas linhas anteriores: } catch {
        } catch {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível abrir', 'Confira se o aparelho tem um navegador disponível.');
            Alert.alert('Não foi possível abrir', 'Confira se o aparelho tem um navegador disponível.');
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: function pedirCancelamento(id) {
    function pedirCancelamento(id) {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Cancelar consulta?', 'O horário poderá ser oferecido à lista de espera.', [
        Alert.alert('Cancelar consulta?', 'O horário poderá ser oferecido à lista de espera.', [
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Voltar', style: 'cancel' },
            { text: 'Voltar', style: 'cancel' },
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar consulta', style: 'destructive', onPress: () => executar(
            { text: 'Cancelar consulta', style: 'destructive', onPress: () => executar(
                // Abre ou continua uma estrutura de dados ou chamada: () => cancelarConsulta(id), 'Consulta cancelada.',
                () => cancelarConsulta(id), 'Consulta cancelada.',
                // Abre ou continua uma estrutura de dados ou chamada: () => setConsultas(atuais => atuais.filter(consulta => consulta.id_sessao !== id)),
                () => setConsultas(atuais => atuais.filter(consulta => consulta.id_sessao !== id)),
            // Continua a instrução iniciada nas linhas anteriores: ) },
            ) },
        // Fecha a estrutura aberta nas linhas anteriores.
        ]);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: async function salvarReagendamento(id) {
    async function salvarReagendamento(id) {
        // Declara ou atualiza os dados usados por este trecho: const dataISO = dataParaAPI(data);
        const dataISO = dataParaAPI(data);
        // Controla este caminho condicional: if (!dataISO || !/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)) {
        if (!dataISO || !/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Data ou horário inválido', 'Use DD/MM/AAAA e HH:MM.');
            Alert.alert('Data ou horário inválido', 'Use DD/MM/AAAA e HH:MM.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (await executar(
        if (await executar(
            // Abre ou continua uma estrutura de dados ou chamada: () => reagendarConsulta(id, dataISO, hora),
            () => reagendarConsulta(id, dataISO, hora),
            // Continua a instrução iniciada nas linhas anteriores: 'Consulta reagendada.',
            'Consulta reagendada.',
            // Abre ou continua uma estrutura de dados ou chamada: () => setConsultas(atuais => atuais.map(consulta => (
            () => setConsultas(atuais => atuais.map(consulta => (
                // Atribui o valor calculado a partir desta expressão: consulta.id_sessao === id
                consulta.id_sessao === id
                    // Continua a instrução iniciada nas linhas anteriores: ? { ...consulta, data: dataISO, hora, confirmada: false }
                    ? { ...consulta, data: dataISO, hora, confirmada: false }
                    // Continua a instrução iniciada nas linhas anteriores: : consulta
                    : consulta
            // Fecha a estrutura aberta nas linhas anteriores.
            ))),
        // Continua a instrução iniciada nas linhas anteriores: )) {
        )) {
            // Continua a instrução iniciada nas linhas anteriores: setEditando(null);
            setEditando(null);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView style={styles.tela} edges={['top']}>
            <ScreenHeader navigation={navigation} title="Minha agenda" />
            <ScrollView contentContainerStyle={styles.conteudo}>
                {carregando && <ActivityIndicator color="#146BE8" />}
                {!!erro && <View>
                    <Text style={styles.erro}>{erro}</Text>
                    <Acao texto="Tentar novamente" secondary onPress={carregar} />
                </View>}
                <Text style={styles.titulo}>Próximas consultas</Text>
                {!consultas.length && !carregando && !erro &&
                    <Text style={styles.ajuda}>Nenhuma consulta futura agendada.</Text>}
                {consultas.map((consulta) => (
                    <View key={consulta.id_sessao} style={styles.cartao}>
                        <Text style={styles.nome}>{consulta.fisioterapeuta}</Text>
                        <Text style={styles.ajuda}>{dataBrasileira(consulta.data)} às {consulta.hora} · {consulta.duracao} minutos</Text>
                        <Text style={styles.estado}>{consulta.confirmada ? 'Confirmada' : 'Aguardando confirmação'}</Text>
                        {!consulta.confirmada && <Acao texto="Confirmar" onPress={() => executar(
                            () => confirmarConsulta(consulta.id_sessao), 'Consulta confirmada.',
                            () => setConsultas(atuais => atuais.map(item => (
                                item.id_sessao === consulta.id_sessao ? { ...item, confirmada: true } : item
                            ))),
                        )} />}
                        {editando === consulta.id_sessao ? (
                            <View>
                                <TextInput accessibilityLabel="Nova data" placeholder="DD/MM/AAAA" value={data}
                                    keyboardType="number-pad" maxLength={10}
                                    onChangeText={texto => setData(mascararData(texto))} style={styles.entrada} />
                                <TextInput accessibilityLabel="Novo horário" placeholder="HH:MM" value={hora}
                                    keyboardType="number-pad" maxLength={5}
                                    onChangeText={texto => setHora(mascararHora(texto))} style={styles.entrada} />
                                <Acao texto="Salvar novo horário" onPress={() => salvarReagendamento(consulta.id_sessao)} />
                            </View>
                        // Continua a instrução iniciada nas linhas anteriores: ) : <Acao texto="Reagendar" secondary onPress={() => {
                        ) : <Acao texto="Reagendar" secondary onPress={() => {
                            setData(dataBrasileira(consulta.data)); setHora(consulta.hora); setEditando(consulta.id_sessao);
                        }} />}
                        <Acao texto="Adicionar ao Google Agenda" secondary
                            onPress={() => abrirGoogleAgenda(consulta)} />
                        <Acao texto="Cancelar consulta" secondary onPress={() => pedirCancelamento(consulta.id_sessao)} />
                    </View>
                ))}

                <Text style={styles.titulo}>Lista de espera</Text>
                <Text style={styles.ajuda}>Quando surgir uma vaga, você receberá um e-mail e um aviso no aparelho enquanto o Mova estiver aberto. A oferta aparece aqui até expirar.</Text>
                {!vinculos.length && !carregando && !erro &&
                    <Text style={styles.ajuda}>Você ainda não tem vínculo com um fisioterapeuta para entrar na lista.</Text>}
                {vinculos.map((vinculo) => (
                    <View key={vinculo.id_vinculo} style={styles.cartao}>
                        <Text style={styles.nome}>{vinculo.fisioterapeuta}</Text>
                        <Text style={styles.ajuda}>{vinculo.aguardando ? 'Você está na lista de espera.' : 'Você ainda não está na lista.'}</Text>
                        {vinculo.oferta && <View>
                            <Text style={styles.estado}>Vaga disponível: {dataBrasileira(vinculo.oferta.data)} às {vinculo.oferta.hora}</Text>
                            <Text style={styles.ajuda}>Valor da sessão: R$ {Number(vinculo.oferta.valor).toFixed(2).replace('.', ',')}</Text>
                            <Acao texto="Aceitar vaga" onPress={() => Alert.alert(
                                'Confirmar vaga',
                                `${dataBrasileira(vinculo.oferta.data)} às ${vinculo.oferta.hora}\nValor: R$ ${Number(vinculo.oferta.valor).toFixed(2).replace('.', ',')}`,
                                [
                                    { text: 'Voltar', style: 'cancel' },
                                    { text: 'Aceitar vaga', onPress: () => executar(
                                        () => aceitarVaga(vinculo.id_vinculo), 'Horário reservado.',
                                        () => setVinculos(atuais => atuais.map(item => (
                                            item.id_vinculo === vinculo.id_vinculo
                                                ? { ...item, aguardando: false, oferta: null } : item
                                        ))),
                                    ) },
                                ],
                            )} />
                        </View>}
                        <Acao secondary texto={vinculo.aguardando ? 'Sair da lista' : 'Entrar na lista'}
                            onPress={() => executar(
                                () => vinculo.aguardando
                                    ? sairDaFila(vinculo.id_vinculo)
                                    : entrarNaFila(vinculo.id_vinculo),
                                'Lista de espera atualizada.',
                                () => setVinculos(atuais => atuais.map(item => (
                                    item.id_vinculo === vinculo.id_vinculo
                                        ? { ...item, aguardando: !vinculo.aguardando,
                                            oferta: vinculo.aguardando ? null : item.oferta }
                                        : item
                                ))),
                            )} />
                    </View>
                ))}
            </ScrollView>
            <MenuUsuario activeTab="Home" navigation={navigation} />
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: tela: { flex: 1, backgroundColor: '#F6FAFD' },
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    // Continua a instrução iniciada nas linhas anteriores: conteudo: { padding: 18, paddingBottom: 40 },
    conteudo: { padding: 18, paddingBottom: 40 },
    // Continua a instrução iniciada nas linhas anteriores: titulo: { fontSize: 20, fontWeight: '800', color: '#10264A', marginTop: 15, marginBottom: 10 },
    titulo: { fontSize: 20, fontWeight: '800', color: '#10264A', marginTop: 15, marginBottom: 10 },
    // Continua a instrução iniciada nas linhas anteriores: cartao: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DFE7F1', borderRadius: 12, padding: 15, marg
    cartao: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DFE7F1', borderRadius: 12, padding: 15, marginBottom: 12 },
    // Continua a instrução iniciada nas linhas anteriores: nome: { color: '#10264A', fontWeight: '700', fontSize: 16 },
    nome: { color: '#10264A', fontWeight: '700', fontSize: 16 },
    // Continua a instrução iniciada nas linhas anteriores: ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 8 },
    ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 8 },
    // Continua a instrução iniciada nas linhas anteriores: estado: { color: '#146BE8', fontWeight: '700', marginTop: 5 },
    estado: { color: '#146BE8', fontWeight: '700', marginTop: 5 },
    // Continua a instrução iniciada nas linhas anteriores: botao: { padding: 12, backgroundColor: '#146BE8', borderRadius: 8, alignItems: 'center', marginTop: 10 },
    botao: { padding: 12, backgroundColor: '#146BE8', borderRadius: 8, alignItems: 'center', marginTop: 10 },
    // Continua a instrução iniciada nas linhas anteriores: secundario: { backgroundColor: '#EAF2FF' },
    secundario: { backgroundColor: '#EAF2FF' },
    // Continua a instrução iniciada nas linhas anteriores: textoBotao: { color: '#FFF', fontWeight: '700' },
    textoBotao: { color: '#FFF', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: textoSecundario: { color: '#146BE8' },
    textoSecundario: { color: '#146BE8' },
    // Continua a instrução iniciada nas linhas anteriores: entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, marginTop: 10, color: '#10264
    entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, marginTop: 10, color: '#10264A' },
    // Continua a instrução iniciada nas linhas anteriores: erro: { color: '#B42318' },
    erro: { color: '#B42318' },
// Fecha a estrutura aberta nas linhas anteriores.
});
