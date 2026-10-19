import { Text, TextInput } from '../components/AccessibleText';
// Importa os ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o React e hooks para efeitos e estados locais.
import React, { useCallback, useEffect, useState } from 'react';
// Importa blocos de UI do React Native para construção de telas de agendamento.
import {
    ActivityIndicator,
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
// Importa SafeAreaView para respeitar as bordas seguras no topo.
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o serviço que consulta os pacientes já vinculados ao fisioterapeuta.
import { listPatients } from '../services/fisioterapeuta/pacientes';
// Importa o serviço que cadastra as sessões no backend.
import { createSessions } from '../services/fisioterapeuta/sessoes';

function formatBrazilianDateInput(value) {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join('/');
}

function formatTimeInput(value) {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    return [digits.slice(0, 2), digits.slice(2)].filter(Boolean).join(':');
}

function formatCpfInput(value) {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
    if (digits.length <= 9) {
        return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
    }
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

function dateToIso(value) {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    if (!match) return null;

    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
        return null;
    }
    return `${match[3]}-${match[2]}-${match[1]}`;
}

function isValidTime(value) {
    const match = /^(\d{2}):(\d{2})$/.exec(value);
    return Boolean(match && Number(match[1]) < 24 && Number(match[2]) < 60);
}

function brazilianMoneyToNumber(value) {
    const trimmed = value.trim();
    if (!/^(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d{1,2})?$/.test(trimmed)) return null;
    const amount = Number(trimmed.replace(/\./g, '').replace(',', '.'));
    return Number.isFinite(amount) && amount > 0 ? amount : null;
}

// Tela de agendamento de novas sessões e prescrição de pacotes fisioterapêuticos.
export default function NovaSessao({ navigation }) {
    // Lista de pacientes já vinculados disponíveis para seleção rápida.
    const [patients, setPatients] = useState([]);
    const [patientPickerOpen, setPatientPickerOpen] = useState(false);
    const [patientsLoading, setPatientsLoading] = useState(true);
    const [patientsError, setPatientsError] = useState('');
    // CPF do paciente selecionado para envio ao backend.
    const [patientCpf, setPatientCpf] = useState('');
    // Data agendada da sessão.
    const [date, setDate] = useState('');
    // Horário previsto para início do atendimento.
    const [time, setTime] = useState('');
    // Duração estimada em minutos da sessão (padrão 45 min).
    const [duration, setDuration] = useState('45');
    // Quantidade total de sessões do pacote contratado (padrão 1).
    const [quantity, setQuantity] = useState('1');
    // Valor em reais cobrado por sessão.
    const [value, setValue] = useState('100,00');
    // Indicador de carregamento durante a criação da sessão.
    const [isSaving, setIsSaving] = useState(false);
    const selectedPatient = patients.find((patient) => (
        String(patient.cpf || '').replace(/\D/g, '') === patientCpf.replace(/\D/g, '')
    ));

    const loadPatients = useCallback(() => {
        listPatients().then(async (firstPage) => {
            const allPatients = [...(firstPage.pacientes || [])];
            for (let page = 2; page <= (firstPage.total_paginas || 1); page += 1) {
                const nextPage = await listPatients(page);
                allPatients.push(...(nextPage.pacientes || []));
            }
            setPatients(allPatients);
        }).catch((error) => {
            setPatientsError(error.message);
        }).finally(() => {
            setPatientsLoading(false);
        });
    }, []);

    useEffect(() => { loadPatients(); }, [loadPatients]);

    const retryPatients = () => {
        setPatientsLoading(true);
        setPatientsError('');
        loadPatients();
    };

    // Submete o agendamento da sessão para o serviço da API.
    const handleSubmit = async () => {
        if (!/^\d{11}$/.test(patientCpf.replace(/\D/g, ''))) {
            Alert.alert('CPF inválido', 'Selecione um paciente ou informe os 11 dígitos do CPF.');
            return;
        }

        const startDate = dateToIso(date);
        if (!startDate) {
            Alert.alert('Data inválida', 'Informe a data no formato brasileiro DD/MM/AAAA.');
            return;
        }
        const today = new Date();
        const todayIso = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'),
            String(today.getDate()).padStart(2, '0')].join('-');
        if (startDate < todayIso) {
            Alert.alert('Data inválida', 'A sessão não pode ser marcada em uma data passada.');
            return;
        }
        if (!isValidTime(time)) {
            Alert.alert('Horário inválido', 'Informe a hora no formato HH:MM, de 00:00 a 23:59.');
            return;
        }
        const agora = new Date();
        const horaAtual = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`;
        if (startDate === todayIso && time <= horaAtual) {
            Alert.alert('Horário inválido', 'Escolha um horário futuro para a sessão de hoje.');
            return;
        }
        if (!/^\d+$/.test(duration) || Number(duration) <= 0) {
            Alert.alert('Duração inválida', 'Informe a duração em minutos.');
            return;
        }
        if (!/^\d+$/.test(quantity) || Number(quantity) <= 0) {
            Alert.alert('Quantidade inválida', 'Informe o número de sessões.');
            return;
        }
        const sessionValue = brazilianMoneyToNumber(value);
        if (sessionValue === null) {
            Alert.alert('Valor inválido', 'Use o formato brasileiro, por exemplo: 100,00 ou 1.234,56.');
            return;
        }

        setIsSaving(true);
        try {
            await createSessions({
                patientCpf: patientCpf.replace(/\D/g, ''),
                quantity: Number(quantity),
                time,
                startDate,
                value: sessionValue,
                duration: Number(duration),
            });
            Alert.alert('Sucesso', 'Sessão agendada com sucesso.', [
                { text: 'OK', onPress: () => navigation.goBack() },
            ]);
        } catch (error) {
            Alert.alert('Não foi possível agendar', error.message);
        } finally {
            setIsSaving(false);
        }
    };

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
                        <ActivityIndicator color="#FFFFFF" />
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
    );
}

// Subcomponente de cabeçalho da página de agendamento.
function PageHeader({ title, onBack }) {
    return (
        <View style={styles.header}>
            <TouchableOpacity accessibilityLabel="Voltar" onPress={onBack} style={styles.headerSide}>
                <Feather name="arrow-left" size={26} color="#1471E6" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{title}</Text>
            <View style={styles.headerSide} />
        </View>
    );
}

// Subcomponente de campo de formulário com rótulo e ícone.
function FormField({ label, icon, ...inputProps }) {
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
    );
}

// Subcomponente de seleção com chevron e rótulo descritivo.
function SelectField({ label, icon, onPress, placeholder, value }) {
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.fieldControl}>
                {icon ? <Feather name={icon} size={20} color="#62718A" /> : null}
                <Text style={styles.fieldPlaceholder}>{value || placeholder}</Text>
                <Feather name="chevron-down" size={21} color="#62718A" />
            </TouchableOpacity>
        </View>
    );
}

// Estilos visuais da tela de agendamento de sessão.
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F6FAFE',
        flex: 1,
    },
    header: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderBottomColor: '#DDE6F0',
        borderBottomWidth: 1,
        flexDirection: 'row',
        height: 74,
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    headerSide: {
        alignItems: 'center',
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    headerTitle: {
        color: '#09245A',
        fontSize: 20,
        fontWeight: '800',
    },
    content: {
        paddingBottom: 36,
        paddingHorizontal: 22,
        paddingTop: 24,
    },
    fieldRow: {
        flexDirection: 'row',
        gap: 14,
    },
    halfField: {
        flex: 1,
    },
    fieldGroup: {
        marginBottom: 17,
    },
    label: {
        color: '#10264A',
        fontSize: 13,
        fontWeight: '800',
        marginBottom: 9,
    },
    fieldControl: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD8E8',
        borderRadius: 11,
        borderWidth: 1,
        flexDirection: 'row',
        height: 57,
        justifyContent: 'space-between',
        paddingHorizontal: 13,
    },
    fieldPlaceholder: {
        color: '#8897AA',
        flex: 1,
        fontSize: 14,
        marginLeft: 10,
    },
    fieldInput: {
        color: '#334155',
        flex: 1,
        fontSize: 14,
        height: '100%',
        marginLeft: 10,
    },
    infoBanner: {
        alignItems: 'center',
        backgroundColor: '#E8F2FF',
        borderRadius: 11,
        flexDirection: 'row',
        marginBottom: 6,
        marginTop: 4,
        padding: 13,
    },
    infoText: {
        color: '#1471E6',
        flex: 1,
        fontSize: 12,
        fontWeight: '600',
        marginLeft: 9,
    },
    submitButton: {
        alignItems: 'center',
        backgroundColor: '#1471E6',
        borderRadius: 9,
        flexDirection: 'row',
        gap: 18,
        height: 54,
        justifyContent: 'center',
        marginTop: 13,
    },
    submitText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '800',
    },
    modalOverlay: {
        backgroundColor: 'rgba(5, 19, 43, 0.55)',
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    modalCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        maxHeight: '75%',
        padding: 18,
    },
    modalHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    modalTitle: {
        color: '#10264A',
        fontSize: 18,
        fontWeight: '800',
    },
    patientList: {
        flexGrow: 0,
    },
    patientOption: {
        borderBottomColor: '#E0E8F1',
        borderBottomWidth: 1,
        paddingVertical: 12,
    },
    patientName: {
        color: '#10264A',
        fontSize: 15,
        fontWeight: '700',
    },
    patientCpf: {
        color: '#62718A',
        fontSize: 12,
        marginTop: 2,
    },
    emptyText: {
        color: '#62718A',
        lineHeight: 20,
        paddingVertical: 12,
    },
    retryButton: {
        backgroundColor: '#FFF0F0',
        borderRadius: 8,
        marginBottom: 10,
        padding: 12,
    },
    retryText: {
        color: '#B42318',
    },
});
