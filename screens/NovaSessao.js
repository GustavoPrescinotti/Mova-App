// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importa os ícones Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa o React e hooks para efeitos e estados locais.
// Importa os módulos ou valores indicados: import React, { useCallback, useEffect, useState } from 'react';
import React, { useCallback, useEffect, useState } from 'react';
// Importa blocos de UI do React Native para construção de telas de agendamento.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: Modal,
    Modal,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa SafeAreaView para respeitar as bordas seguras no topo.
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o serviço que consulta os pacientes já vinculados ao fisioterapeuta.
// Importa os módulos ou valores indicados: import { listPatients } from '../services/fisioterapeuta/pacientes';
import { listPatients } from '../services/fisioterapeuta/pacientes';
// Importa o serviço que cadastra as sessões no backend.
// Importa os módulos ou valores indicados: import { createSessions } from '../services/fisioterapeuta/sessoes';
import { createSessions } from '../services/fisioterapeuta/sessoes';

// Define uma função para agrupar este comportamento: function formatBrazilianDateInput(value) {
function formatBrazilianDateInput(value) {
    // Declara ou atualiza os dados usados por este trecho: const digits = value.replace(/\D/g, '').slice(0, 8);
    const digits = value.replace(/\D/g, '').slice(0, 8);
    // Devolve o resultado desta função: return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join('/');
    return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join('/');
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function formatTimeInput(value) {
function formatTimeInput(value) {
    // Declara ou atualiza os dados usados por este trecho: const digits = value.replace(/\D/g, '').slice(0, 4);
    const digits = value.replace(/\D/g, '').slice(0, 4);
    // Devolve o resultado desta função: return [digits.slice(0, 2), digits.slice(2)].filter(Boolean).join(':');
    return [digits.slice(0, 2), digits.slice(2)].filter(Boolean).join(':');
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function formatCpfInput(value) {
function formatCpfInput(value) {
    // Declara ou atualiza os dados usados por este trecho: const digits = value.replace(/\D/g, '').slice(0, 11);
    const digits = value.replace(/\D/g, '').slice(0, 11);
    // Controla este caminho condicional: if (digits.length <= 3) return digits;
    if (digits.length <= 3) return digits;
    // Controla este caminho condicional: if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
    if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
    // Controla este caminho condicional: if (digits.length <= 9) {
    if (digits.length <= 9) {
        // Devolve o resultado desta função: return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
        return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function dateToIso(value) {
function dateToIso(value) {
    // Declara ou atualiza os dados usados por este trecho: const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    // Controla este caminho condicional: if (!match) return null;
    if (!match) return null;

    // Declara ou atualiza os dados usados por este trecho: const day = Number(match[1]);
    const day = Number(match[1]);
    // Declara ou atualiza os dados usados por este trecho: const month = Number(match[2]);
    const month = Number(match[2]);
    // Declara ou atualiza os dados usados por este trecho: const year = Number(match[3]);
    const year = Number(match[3]);
    // Declara ou atualiza os dados usados por este trecho: const date = new Date(year, month - 1, day);
    const date = new Date(year, month - 1, day);
    // Controla este caminho condicional: if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
        // Devolve o resultado desta função: return null;
        return null;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return `${match[3]}-${match[2]}-${match[1]}`;
    return `${match[3]}-${match[2]}-${match[1]}`;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function isValidTime(value) {
function isValidTime(value) {
    // Declara ou atualiza os dados usados por este trecho: const match = /^(\d{2}):(\d{2})$/.exec(value);
    const match = /^(\d{2}):(\d{2})$/.exec(value);
    // Devolve o resultado desta função: return Boolean(match && Number(match[1]) < 24 && Number(match[2]) < 60);
    return Boolean(match && Number(match[1]) < 24 && Number(match[2]) < 60);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function brazilianMoneyToNumber(value) {
function brazilianMoneyToNumber(value) {
    // Declara ou atualiza os dados usados por este trecho: const trimmed = value.trim();
    const trimmed = value.trim();
    // Controla este caminho condicional: if (!/^(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d{1,2})?$/.test(trimmed)) return null;
    if (!/^(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d{1,2})?$/.test(trimmed)) return null;
    // Declara ou atualiza os dados usados por este trecho: const amount = Number(trimmed.replace(/\./g, '').replace(',', '.'));
    const amount = Number(trimmed.replace(/\./g, '').replace(',', '.'));
    // Devolve o resultado desta função: return Number.isFinite(amount) && amount > 0 ? amount : null;
    return Number.isFinite(amount) && amount > 0 ? amount : null;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Tela de agendamento de novas sessões e prescrição de pacotes fisioterapêuticos.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function NovaSessao({ navigation }) {
export default function NovaSessao({ navigation }) {
    // Lista de pacientes já vinculados disponíveis para seleção rápida.
    // Declara ou atualiza os dados usados por este trecho: const [patients, setPatients] = useState([]);
    const [patients, setPatients] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [patientPickerOpen, setPatientPickerOpen] = useState(false);
    const [patientPickerOpen, setPatientPickerOpen] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [patientsLoading, setPatientsLoading] = useState(true);
    const [patientsLoading, setPatientsLoading] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [patientsError, setPatientsError] = useState('');
    const [patientsError, setPatientsError] = useState('');
    // CPF do paciente selecionado para envio ao backend.
    // Declara ou atualiza os dados usados por este trecho: const [patientCpf, setPatientCpf] = useState('');
    const [patientCpf, setPatientCpf] = useState('');
    // Data agendada da sessão.
    // Declara ou atualiza os dados usados por este trecho: const [date, setDate] = useState('');
    const [date, setDate] = useState('');
    // Horário previsto para início do atendimento.
    // Declara ou atualiza os dados usados por este trecho: const [time, setTime] = useState('');
    const [time, setTime] = useState('');
    // Duração estimada em minutos da sessão (padrão 45 min).
    // Declara ou atualiza os dados usados por este trecho: const [duration, setDuration] = useState('45');
    const [duration, setDuration] = useState('45');
    // Quantidade total de sessões do pacote contratado (padrão 1).
    // Declara ou atualiza os dados usados por este trecho: const [quantity, setQuantity] = useState('1');
    const [quantity, setQuantity] = useState('1');
    // Valor em reais cobrado por sessão.
    // Declara ou atualiza os dados usados por este trecho: const [value, setValue] = useState('100,00');
    const [value, setValue] = useState('100,00');
    // Indicador de carregamento durante a criação da sessão.
    // Declara ou atualiza os dados usados por este trecho: const [isSaving, setIsSaving] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const selectedPatient = patients.find((patient) => (
    const selectedPatient = patients.find((patient) => (
        // Continua a instrução iniciada nas linhas anteriores: String(patient.cpf || '').replace(/\D/g, '') === patientCpf.replace(/\D/g, '')
        String(patient.cpf || '').replace(/\D/g, '') === patientCpf.replace(/\D/g, '')
    // Fecha a estrutura aberta nas linhas anteriores.
    ));

    // Declara ou atualiza os dados usados por este trecho: const loadPatients = useCallback(() => {
    const loadPatients = useCallback(() => {
        // Continua a instrução iniciada nas linhas anteriores: listPatients().then(async (firstPage) => {
        listPatients().then(async (firstPage) => {
            // Declara ou atualiza os dados usados por este trecho: const allPatients = [...(firstPage.pacientes || [])];
            const allPatients = [...(firstPage.pacientes || [])];
            // Repete este bloco conforme a condição indicada: for (let page = 2; page <= (firstPage.total_paginas || 1); page += 1) {
            for (let page = 2; page <= (firstPage.total_paginas || 1); page += 1) {
                // Declara ou atualiza os dados usados por este trecho: const nextPage = await listPatients(page);
                const nextPage = await listPatients(page);
                // Continua a instrução iniciada nas linhas anteriores: allPatients.push(...(nextPage.pacientes || []));
                allPatients.push(...(nextPage.pacientes || []));
            // Fecha a estrutura aberta nas linhas anteriores.
            }
            // Continua a instrução iniciada nas linhas anteriores: setPatients(allPatients);
            setPatients(allPatients);
        // Continua a instrução iniciada nas linhas anteriores: }).catch((error) => {
        }).catch((error) => {
            // Continua a instrução iniciada nas linhas anteriores: setPatientsError(error.message);
            setPatientsError(error.message);
        // Continua a instrução iniciada nas linhas anteriores: }).finally(() => {
        }).finally(() => {
            // Continua a instrução iniciada nas linhas anteriores: setPatientsLoading(false);
            setPatientsLoading(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => { loadPatients(); }, [loadPatients]);
    useEffect(() => { loadPatients(); }, [loadPatients]);

    // Declara ou atualiza os dados usados por este trecho: const retryPatients = () => {
    const retryPatients = () => {
        // Continua a instrução iniciada nas linhas anteriores: setPatientsLoading(true);
        setPatientsLoading(true);
        // Continua a instrução iniciada nas linhas anteriores: setPatientsError('');
        setPatientsError('');
        // Continua a instrução iniciada nas linhas anteriores: loadPatients();
        loadPatients();
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Submete o agendamento da sessão para o serviço da API.
    // Declara ou atualiza os dados usados por este trecho: const handleSubmit = async () => {
    const handleSubmit = async () => {
        // Controla este caminho condicional: if (!/^\d{11}$/.test(patientCpf.replace(/\D/g, ''))) {
        if (!/^\d{11}$/.test(patientCpf.replace(/\D/g, ''))) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('CPF inválido', 'Selecione um paciente ou informe os 11 dígitos do CPF.');
            Alert.alert('CPF inválido', 'Selecione um paciente ou informe os 11 dígitos do CPF.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Declara ou atualiza os dados usados por este trecho: const startDate = dateToIso(date);
        const startDate = dateToIso(date);
        // Controla este caminho condicional: if (!startDate) {
        if (!startDate) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Data inválida', 'Informe a data no formato brasileiro DD/MM/AAAA.');
            Alert.alert('Data inválida', 'Informe a data no formato brasileiro DD/MM/AAAA.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Declara ou atualiza os dados usados por este trecho: const today = new Date();
        const today = new Date();
        // Declara ou atualiza os dados usados por este trecho: const todayIso = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'),
        const todayIso = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'),
            // Continua a instrução iniciada nas linhas anteriores: String(today.getDate()).padStart(2, '0')].join('-');
            String(today.getDate()).padStart(2, '0')].join('-');
        // Controla este caminho condicional: if (startDate < todayIso) {
        if (startDate < todayIso) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Data inválida', 'A sessão não pode ser marcada em uma data passada.');
            Alert.alert('Data inválida', 'A sessão não pode ser marcada em uma data passada.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (!isValidTime(time)) {
        if (!isValidTime(time)) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Horário inválido', 'Informe a hora no formato HH:MM, de 00:00 a 23:59.');
            Alert.alert('Horário inválido', 'Informe a hora no formato HH:MM, de 00:00 a 23:59.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Declara ou atualiza os dados usados por este trecho: const agora = new Date();
        const agora = new Date();
        // Declara ou atualiza os dados usados por este trecho: const horaAtual = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2,
        const horaAtual = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`;
        // Controla este caminho condicional: if (startDate === todayIso && time <= horaAtual) {
        if (startDate === todayIso && time <= horaAtual) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Horário inválido', 'Escolha um horário futuro para a sessão de hoje.');
            Alert.alert('Horário inválido', 'Escolha um horário futuro para a sessão de hoje.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (!/^\d+$/.test(duration) || Number(duration) <= 0) {
        if (!/^\d+$/.test(duration) || Number(duration) <= 0) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Duração inválida', 'Informe a duração em minutos.');
            Alert.alert('Duração inválida', 'Informe a duração em minutos.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (!/^\d+$/.test(quantity) || Number(quantity) <= 0) {
        if (!/^\d+$/.test(quantity) || Number(quantity) <= 0) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Quantidade inválida', 'Informe o número de sessões.');
            Alert.alert('Quantidade inválida', 'Informe o número de sessões.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Declara ou atualiza os dados usados por este trecho: const sessionValue = brazilianMoneyToNumber(value);
        const sessionValue = brazilianMoneyToNumber(value);
        // Controla este caminho condicional: if (sessionValue === null) {
        if (sessionValue === null) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Valor inválido', 'Use o formato brasileiro, por exemplo: 100,00 ou 1.234,56.');
            Alert.alert('Valor inválido', 'Use o formato brasileiro, por exemplo: 100,00 ou 1.234,56.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: setIsSaving(true);
        setIsSaving(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Aguarda a conclusão da operação assíncrona: await createSessions({
            await createSessions({
                // Continua a instrução iniciada nas linhas anteriores: patientCpf: patientCpf.replace(/\D/g, ''),
                patientCpf: patientCpf.replace(/\D/g, ''),
                // Continua a instrução iniciada nas linhas anteriores: quantity: Number(quantity),
                quantity: Number(quantity),
                // Continua a instrução iniciada nas linhas anteriores: time,
                time,
                // Continua a instrução iniciada nas linhas anteriores: startDate,
                startDate,
                // Continua a instrução iniciada nas linhas anteriores: value: sessionValue,
                value: sessionValue,
                // Continua a instrução iniciada nas linhas anteriores: duration: Number(duration),
                duration: Number(duration),
            // Fecha a estrutura aberta nas linhas anteriores.
            });
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Sucesso', 'Sessão agendada com sucesso.', [
            Alert.alert('Sucesso', 'Sessão agendada com sucesso.', [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'OK', onPress: () => navigation.goBack() },
                { text: 'OK', onPress: () => navigation.goBack() },
            // Fecha a estrutura aberta nas linhas anteriores.
            ]);
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível agendar', error.message);
            Alert.alert('Não foi possível agendar', error.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setIsSaving(false);
            setIsSaving(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Cabeçalho da página com botão voltar. */}
            <PageHeader title="Nova sessão" onBack={() => navigation.goBack()} />

            {/* Conteúdo com os campos do formulário de agendamento. */}
            <ScrollView contentContainerStyle={styles.content}>
                {/* Seleção rápida ou CPF digitado manualmente. */}
                <SelectField
                    label="Paciente"
                    onPress={() => setPatientPickerOpen(true)}
                    placeholder="Selecionar paciente"
                    value={selectedPatient?.nome}
                />

                {/* Campo para visualização ou edição direta do CPF do paciente. */}
                <FormField
                    keyboardType="number-pad"
                    label="CPF do paciente"
                    maxLength={14}
                    onChangeText={(text) => setPatientCpf(formatCpfInput(text))}
                    placeholder="000.000.000-00"
                    value={patientCpf}
                />

                <FormField
                    icon="calendar"
                    keyboardType="number-pad"
                    label="Data (DD/MM/AAAA)"
                    maxLength={10}
                    onChangeText={(text) => setDate(formatBrazilianDateInput(text))}
                    placeholder="DD/MM/AAAA"
                    value={date}
                />
                <FormField
                    icon="clock"
                    keyboardType="number-pad"
                    label="Horário (HH:MM)"
                    maxLength={5}
                    onChangeText={(text) => setTime(formatTimeInput(text))}
                    placeholder="HH:MM"
                    value={time}
                />

                <FormField
                    icon="clock"
                    keyboardType="number-pad"
                    label="Duração (min)"
                    onChangeText={(text) => setDuration(text.replace(/\D/g, ''))}
                    placeholder="45"
                    value={duration}
                />

                {/* Linha horizontal para quantidade de sessões do pacote e valor cobrado. */}
                <View style={styles.fieldRow}>
                    <View style={styles.halfField}>
                        <FormField
                            keyboardType="number-pad"
                            label="Quantidade"
                            onChangeText={(text) => setQuantity(text.replace(/\D/g, ''))}
                            placeholder="1"
                            value={quantity}
                        />
                    </View>
                    <View style={styles.halfField}>
                        <FormField
                            keyboardType="decimal-pad"
                            label="Valor (R$)"
                            onChangeText={(text) => setValue(text.replace(/[^\d.,]/g, ''))}
                            placeholder="100,00"
                            value={value}
                        />
                    </View>
                </View>

                {/* O backend envia o convite por e-mail após o cadastro. */}
                <View style={styles.infoBanner}>
                    <Feather name="info" size={19} color="#1471E6" />
                    <Text style={styles.infoText}>
                        O paciente receberá automaticamente um e-mail com os horários e o convite para adicionar as sessões à agenda.
                    </Text>
                </View>

                {/* Botão de confirmação para agendar e cadastrar a sessão. */}
                <TouchableOpacity
                    activeOpacity={0.85}
                    disabled={isSaving}
                    onPress={handleSubmit}
                    style={styles.submitButton}
                >
                    {isSaving ? (
                        // Insere este elemento na interface: <ActivityIndicator color="#FFFFFF" />
                        <ActivityIndicator color="#FFFFFF" />
                    // Continua a instrução iniciada nas linhas anteriores: ) : (
                    ) : (
                        <>
                            <Feather name="calendar" size={22} color="#FFFFFF" />
                            <Text style={styles.submitText}>Agendar sessão</Text>
                        </>
                    )}
                </TouchableOpacity>
            </ScrollView>
            <Modal animationType="fade" transparent visible={patientPickerOpen}
                onRequestClose={() => setPatientPickerOpen(false)}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Selecionar paciente</Text>
                            <TouchableOpacity accessibilityLabel="Fechar seleção de paciente"
                                onPress={() => setPatientPickerOpen(false)}>
                                <Feather name="x" size={24} color="#10264A" />
                            </TouchableOpacity>
                        </View>
                        {patientsLoading ? <ActivityIndicator color="#1471E6" /> : null}
                        {patientsError ? (
                            <TouchableOpacity onPress={retryPatients} style={styles.retryButton}>
                                <Text style={styles.retryText}>{patientsError} Toque para tentar novamente.</Text>
                            </TouchableOpacity>
                        ) : null}
                        {!patientsLoading && !patientsError && !patients.length ? (
                            <Text style={styles.emptyText}>Nenhum paciente vinculado. Você pode informar o CPF no formulário.</Text>
                        ) : null}
                        <ScrollView style={styles.patientList}>
                            {patients.map((patient) => (
                                // Insere este elemento na interface: <TouchableOpacity key={patient.id_usuario} style={styles.patientOption}
                                <TouchableOpacity key={patient.id_usuario} style={styles.patientOption}
                                    onPress={() => {
                                        setPatientCpf(formatCpfInput(String(patient.cpf || '')));
                                        setPatientPickerOpen(false);
                                    }}>
                                    <Text style={styles.patientName}>{patient.nome}</Text>
                                    <Text style={styles.patientCpf}>{patient.cpf}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Subcomponente de cabeçalho da página de agendamento.
// Define uma função para agrupar este comportamento: function PageHeader({ title, onBack }) {
function PageHeader({ title, onBack }) {
    // Devolve o resultado desta função: return (
    return (
        <View style={styles.header}>
            <TouchableOpacity accessibilityLabel="Voltar" onPress={onBack} style={styles.headerSide}>
                <Feather name="arrow-left" size={26} color="#1471E6" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{title}</Text>
            <View style={styles.headerSide} />
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Subcomponente de campo de formulário com rótulo e ícone.
// Define uma função para agrupar este comportamento: function FormField({ label, icon, ...inputProps }) {
function FormField({ label, icon, ...inputProps }) {
    // Devolve o resultado desta função: return (
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.fieldControl}>
                {icon ? <Feather name={icon} size={20} color="#62718A" /> : null}
                <TextInput
                    placeholderTextColor="#8897AA"
                    style={styles.fieldInput}
                    {...inputProps}
                />
            </View>
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Subcomponente de seleção com chevron e rótulo descritivo.
// Define uma função para agrupar este comportamento: function SelectField({ label, icon, onPress, placeholder, value }) {
function SelectField({ label, icon, onPress, placeholder, value }) {
    // Devolve o resultado desta função: return (
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.fieldControl}>
                {icon ? <Feather name={icon} size={20} color="#62718A" /> : null}
                <Text style={styles.fieldPlaceholder}>{value || placeholder}</Text>
                <Feather name="chevron-down" size={21} color="#62718A" />
            </TouchableOpacity>
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais da tela de agendamento de sessão.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6FAFE',
        backgroundColor: '#F6FAFE',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: header: {
    header: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderBottomColor: '#DDE6F0',
        borderBottomColor: '#DDE6F0',
        // Continua a instrução iniciada nas linhas anteriores: borderBottomWidth: 1,
        borderBottomWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 74,
        height: 74,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: headerSide: {
    headerSide: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 44,
        height: 44,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 44,
        width: 44,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: headerTitle: {
    headerTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#09245A',
        color: '#09245A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 20,
        fontSize: 20,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 36,
        paddingBottom: 36,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 22,
        paddingHorizontal: 22,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 24,
        paddingTop: 24,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: fieldRow: {
    fieldRow: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 14,
        gap: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: halfField: {
    halfField: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: fieldGroup: {
    fieldGroup: {
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 17,
        marginBottom: 17,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: label: {
    label: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#10264A',
        color: '#10264A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 9,
        marginBottom: 9,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: fieldControl: {
    fieldControl: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD8E8',
        borderColor: '#CBD8E8',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 11,
        borderRadius: 11,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 57,
        height: 57,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 13,
        paddingHorizontal: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: fieldPlaceholder: {
    fieldPlaceholder: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#8897AA',
        color: '#8897AA',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 10,
        marginLeft: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: fieldInput: {
    fieldInput: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#334155',
        color: '#334155',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: height: '100%',
        height: '100%',
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 10,
        marginLeft: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: infoBanner: {
    infoBanner: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E8F2FF',
        backgroundColor: '#E8F2FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 11,
        borderRadius: 11,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 6,
        marginBottom: 6,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 4,
        marginTop: 4,
        // Continua a instrução iniciada nas linhas anteriores: padding: 13,
        padding: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: infoText: {
    infoText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#1471E6',
        color: '#1471E6',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 9,
        marginLeft: 9,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: submitButton: {
    submitButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1471E6',
        backgroundColor: '#1471E6',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 9,
        borderRadius: 9,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 18,
        gap: 18,
        // Continua a instrução iniciada nas linhas anteriores: height: 54,
        height: 54,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 13,
        marginTop: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: submitText: {
    submitText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 16,
        fontSize: 16,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalOverlay: {
    modalOverlay: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: 'rgba(5, 19, 43, 0.55)',
        backgroundColor: 'rgba(5, 19, 43, 0.55)',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: padding: 20,
        padding: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalCard: {
    modalCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: maxHeight: '75%',
        maxHeight: '75%',
        // Continua a instrução iniciada nas linhas anteriores: padding: 18,
        padding: 18,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalHeader: {
    modalHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalTitle: {
    modalTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#10264A',
        color: '#10264A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 18,
        fontSize: 18,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: patientList: {
    patientList: {
        // Continua a instrução iniciada nas linhas anteriores: flexGrow: 0,
        flexGrow: 0,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: patientOption: {
    patientOption: {
        // Continua a instrução iniciada nas linhas anteriores: borderBottomColor: '#E0E8F1',
        borderBottomColor: '#E0E8F1',
        // Continua a instrução iniciada nas linhas anteriores: borderBottomWidth: 1,
        borderBottomWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 12,
        paddingVertical: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: patientName: {
    patientName: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#10264A',
        color: '#10264A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: patientCpf: {
    patientCpf: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#62718A',
        color: '#62718A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 2,
        marginTop: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: emptyText: {
    emptyText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#62718A',
        color: '#62718A',
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 20,
        lineHeight: 20,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 12,
        paddingVertical: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: retryButton: {
    retryButton: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFF0F0',
        backgroundColor: '#FFF0F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
        // Continua a instrução iniciada nas linhas anteriores: padding: 12,
        padding: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: retryText: {
    retryText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#B42318',
        color: '#B42318',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
