import { Text, TextInput } from '../components/AccessibleText';
import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import { getPatientDashboard } from '../services/dashboard/getPatientDashboard';
import { sincronizarLembretesDoPaciente } from '../services/localNotifications';
import {
    aceitarVaga, cancelarConsulta, confirmarConsulta, entrarNaFila,
    minhaFila, minhasConsultas, reagendarConsulta, sairDaFila,
} from '../services/sprintMobile';

function Acao({ texto, onPress, secondary = false }) {
    return (
        <Pressable onPress={onPress} style={[styles.botao, secondary && styles.secundario]}>
            <Text style={[styles.textoBotao, secondary && styles.textoSecundario]}>{texto}</Text>
        </Pressable>
    );
}

function dataBrasileira(dataISO) {
    const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dataISO || '');
    return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : dataISO;
}

function mascararData(valor) {
    const numeros = valor.replace(/\D/g, '').slice(0, 8);
    return [numeros.slice(0, 2), numeros.slice(2, 4), numeros.slice(4)]
        .filter(Boolean).join('/');
}

function mascararHora(valor) {
    const numeros = valor.replace(/\D/g, '').slice(0, 4);
    return [numeros.slice(0, 2), numeros.slice(2)].filter(Boolean).join(':');
}

function dataParaAPI(valor) {
    const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor);
    if (!partes) return null;
    const dia = Number(partes[1]);
    const mes = Number(partes[2]);
    const ano = Number(partes[3]);
    const data = new Date(ano, mes - 1, dia);
    if (data.getFullYear() !== ano || data.getMonth() !== mes - 1 || data.getDate() !== dia) {
        return null;
    }
    return `${partes[3]}-${partes[2]}-${partes[1]}`;
}

function linkGoogleAgenda(consulta) {
    const [ano, mes, dia] = consulta.data.split('-').map(Number);
    const [horas, minutos] = consulta.hora.split(':').map(Number);
    const duracao = Number(consulta.duracao);
    if (!ano || !mes || !dia || !Number.isFinite(horas) || !Number.isFinite(minutos) || !duracao) {
        return null;
    }

    // A API guarda o horário local de São Paulo. UTC é usado aqui apenas
    // para somar a duração sem depender do fuso configurado no aparelho.
    const inicio = new Date(Date.UTC(ano, mes - 1, dia, horas, minutos));
    const fim = new Date(inicio.getTime() + duracao * 60_000);
    const formatar = (valor) => valor.toISOString().replace(/[-:]/g, '').slice(0, 15);
    const parametros = [
        'action=TEMPLATE',
        `text=${encodeURIComponent('Sessão de fisioterapia - Mova')}`,
        `dates=${formatar(inicio)}/${formatar(fim)}`,
        'ctz=America%2FSao_Paulo',
        `details=${encodeURIComponent(`Sessão com ${consulta.fisioterapeuta}.`)}`,
    ];
    return `https://calendar.google.com/calendar/render?${parametros.join('&')}`;
}

export default function MinhaAgenda({ navigation }) {
    const [consultas, setConsultas] = useState([]);
    const [vinculos, setVinculos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');
    const [editando, setEditando] = useState(null);
    const [data, setData] = useState('');
    const [hora, setHora] = useState('');

    const carregar = useCallback(async () => {
        setCarregando(true);
        try {
            const [agenda, fila] = await Promise.all([minhasConsultas(), minhaFila()]);
            setConsultas(agenda.consultas || []);
            setVinculos(fila.vinculos || []);
            setErro('');
            return true;
        } catch (falha) {
            setErro(falha.message);
            return false;
        } finally {
            setCarregando(false);
        }
    }, []);

    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    async function executar(operacao, mensagem, atualizarLocal) {
        let resultado;
        try {
            resultado = await operacao();
        } catch (falha) {
            Alert.alert('Não foi possível concluir', falha.message);
            return false;
        }

        atualizarLocal?.(resultado);
        const listaAtualizada = await carregar();
        try {
            // Atualiza os lembretes locais depois de confirmar, cancelar ou mudar horário.
            const resumo = await getPatientDashboard();
            await sincronizarLembretesDoPaciente(resumo);
        } catch {
            // Falha dos lembretes não desfaz a ação salva na agenda.
        }
        Alert.alert(
            listaAtualizada ? 'Pronto' : 'Alteração salva',
            listaAtualizada ? mensagem : `${mensagem} Não foi possível atualizar a lista. Toque em Tentar novamente.`,
        );
        return true;
    }

    async function abrirGoogleAgenda(consulta) {
        const link = linkGoogleAgenda(consulta);
        if (!link) {
            Alert.alert('Horário inválido', 'Não foi possível montar o convite desta consulta.');
            return;
        }
        try {
            await Linking.openURL(link);
        } catch {
            Alert.alert('Não foi possível abrir', 'Confira se o aparelho tem um navegador disponível.');
        }
    }

    function pedirCancelamento(id) {
        Alert.alert('Cancelar consulta?', 'O horário poderá ser oferecido à lista de espera.', [
            { text: 'Voltar', style: 'cancel' },
            { text: 'Cancelar consulta', style: 'destructive', onPress: () => executar(
                () => cancelarConsulta(id), 'Consulta cancelada.',
                () => setConsultas(atuais => atuais.filter(consulta => consulta.id_sessao !== id)),
            ) },
        ]);
    }

    async function salvarReagendamento(id) {
        const dataISO = dataParaAPI(data);
        if (!dataISO || !/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)) {
            Alert.alert('Data ou horário inválido', 'Use DD/MM/AAAA e HH:MM.');
            return;
        }
        if (await executar(
            () => reagendarConsulta(id, dataISO, hora),
            'Consulta reagendada.',
            () => setConsultas(atuais => atuais.map(consulta => (
                consulta.id_sessao === id
                    ? { ...consulta, data: dataISO, hora, confirmada: false }
                    : consulta
            ))),
        )) {
            setEditando(null);
        }
    }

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
                        ) : <Acao texto="Reagendar" secondary onPress={() => {
                            setData(dataBrasileira(consulta.data)); setHora(consulta.hora); setEditando(consulta.id_sessao);
                        }} />}
                        <Acao texto="Adicionar ao Google Agenda" secondary
                            onPress={() => abrirGoogleAgenda(consulta)} />
                        <Acao texto="Cancelar consulta" secondary onPress={() => pedirCancelamento(consulta.id_sessao)} />
                    </View>
                ))}

                <Text style={styles.titulo}>Lista de espera</Text>
                <Text style={styles.ajuda}>Quando surgir uma vaga, você receberá um e-mail e poderá aceitá-la aqui em até 24 horas.</Text>
                {vinculos.map((vinculo) => (
                    <View key={vinculo.id_vinculo} style={styles.cartao}>
                        <Text style={styles.nome}>{vinculo.fisioterapeuta}</Text>
                        <Text style={styles.ajuda}>{vinculo.aguardando ? 'Você está na lista de espera.' : 'Você ainda não está na lista.'}</Text>
                        {vinculo.oferta && <View>
                            <Text style={styles.estado}>Vaga disponível: {dataBrasileira(vinculo.oferta.data)} às {vinculo.oferta.hora}</Text>
                            <Acao texto="Aceitar vaga" onPress={() => executar(
                                () => aceitarVaga(vinculo.id_vinculo), 'Horário reservado.',
                                () => setVinculos(atuais => atuais.map(item => (
                                    item.id_vinculo === vinculo.id_vinculo
                                        ? { ...item, aguardando: false, oferta: null } : item
                                ))),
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
    );
}

const styles = StyleSheet.create({
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    conteudo: { padding: 18, paddingBottom: 40 },
    titulo: { fontSize: 20, fontWeight: '800', color: '#10264A', marginTop: 15, marginBottom: 10 },
    cartao: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DFE7F1', borderRadius: 12, padding: 15, marginBottom: 12 },
    nome: { color: '#10264A', fontWeight: '700', fontSize: 16 },
    ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 8 },
    estado: { color: '#146BE8', fontWeight: '700', marginTop: 5 },
    botao: { padding: 12, backgroundColor: '#146BE8', borderRadius: 8, alignItems: 'center', marginTop: 10 },
    secundario: { backgroundColor: '#EAF2FF' },
    textoBotao: { color: '#FFF', fontWeight: '700' },
    textoSecundario: { color: '#146BE8' },
    entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, marginTop: 10, color: '#10264A' },
    erro: { color: '#B42318' },
});
