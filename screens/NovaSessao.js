// Importa os ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o React e hooks para efeitos e estados locais.
import React, { useEffect, useState } from 'react';
// Importa blocos de UI do React Native para construção de telas de agendamento.
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
// Importa SafeAreaView para respeitar as bordas seguras no topo.
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o serviço que consulta os pacientes com status ativo.
import { listActivePatients } from '../services/fisioterapeuta/pacientes';
// Importa o serviço que cadastra as sessões no backend.
import { createSessions } from '../services/fisioterapeuta/sessoes';

// Converte datas brasileiras no formato dd/mm/aaaa para o formato padrão do banco: aaaa-mm-dd.
function normalizeDate(value) {
    const parts = value.split('/');
    if (parts.length === 3) {
        return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    return value;
}

// Tela de agendamento de novas sessões e prescrição de pacotes fisioterapêuticos.
export default function NovaSessao({ navigation, route }) {
    // Controla se o paciente deve receber notificação da sessão agendada.
    const [shouldNotifyPatient, setShouldNotifyPatient] = useState(true);
    // Lista de pacientes ativos disponíveis para atendimento.
    const [patients, setPatients] = useState([]);
    // Índice do paciente atualmente selecionado no seletor cíclico.
    const [selectedPatientIndex, setSelectedPatientIndex] = useState(-1);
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
    const [value, setValue] = useState('100');
    // Indicador de carregamento durante a criação da sessão.
    const [isSaving, setIsSaving] = useState(false);
    // Quantidade de exercícios já selecionados vindos da tela AdicionarExercicios.
    const selectedExerciseCount = route.params?.selectedCount || 0;
    // Paciente selecionado com base no índice atual.
    const selectedPatient = patients[selectedPatientIndex];

    // Carrega a lista de pacientes ativos do fisioterapeuta ao abrir a tela.
    useEffect(() => {
        listActivePatients()
            .then((response) => setPatients(response.pacientes || []))
            .catch((error) => Alert.alert('Não foi possível carregar os pacientes', error.message));
    }, []);

    // Alterna para o próximo paciente da lista a cada toque no campo de seleção.
    const selectNextPatient = () => {
        if (!patients.length) {
            Alert.alert('Nenhum paciente ativo foi encontrado.');
            return;
        }
        const nextIndex = (selectedPatientIndex + 1) % patients.length;
        setSelectedPatientIndex(nextIndex);
        setPatientCpf(patients[nextIndex].cpf || '');
    };

    // Submete o agendamento da sessão para o serviço da API.
    const handleSubmit = async () => {
        if (!patientCpf.trim()) {
            Alert.alert('Selecione um paciente ou informe o CPF.');
            return;
        }

        setIsSaving(true);
        try {
            await createSessions({
                patientCpf,
                quantity: Number(quantity),
                time,
                startDate: normalizeDate(date),
                value: Number(value.replace(',', '.')),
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
                {/* Seletor do paciente ativo. */}
                <SelectField
                    label="Paciente"
                    onPress={selectNextPatient}
                    placeholder="Selecionar paciente"
                    value={selectedPatient?.nome}
                />

                {/* Campo para visualização ou edição direta do CPF do paciente. */}
                <FormField
                    keyboardType="numeric"
                    label="CPF do paciente"
                    onChangeText={setPatientCpf}
                    placeholder="000.000.000-00"
                    value={patientCpf}
                />

                {/* Linha horizontal para data e horário da sessão. */}
                <View style={styles.fieldRow}>
                    <View style={styles.halfField}>
                        <FormField
                            icon="calendar"
                            label="Data da sessão"
                            onChangeText={setDate}
                            placeholder="dd/mm/aaaa"
                            value={date}
                        />
                    </View>
                    <View style={styles.halfField}>
                        <FormField
                            icon="clock"
                            label="Horário"
                            onChangeText={setTime}
                            placeholder="00:00"
                            value={time}
                        />
                    </View>
                </View>

                {/* Linha horizontal para duração estimada e tipo da sessão. */}
                <View style={styles.fieldRow}>
                    <View style={styles.halfField}>
                        <FormField
                            icon="clock"
                            keyboardType="numeric"
                            label="Duração (min)"
                            onChangeText={setDuration}
                            placeholder="45"
                            value={duration}
                        />
                    </View>
                    <View style={styles.halfField}>
                        <SelectField icon="clipboard" label="Tipo de sessão" placeholder="Avaliação" />
                    </View>
                </View>

                {/* Linha horizontal para quantidade de sessões do pacote e valor cobrado. */}
                <View style={styles.fieldRow}>
                    <View style={styles.halfField}>
                        <FormField
                            keyboardType="numeric"
                            label="Quantidade"
                            onChangeText={setQuantity}
                            placeholder="1"
                            value={quantity}
                        />
                    </View>
                    <View style={styles.halfField}>
                        <FormField
                            keyboardType="decimal-pad"
                            label="Valor da sessão"
                            onChangeText={setValue}
                            placeholder="100,00"
                            value={value}
                        />
                    </View>
                </View>

                {/* Seletor e contador de exercícios a prescrever na sessão. */}
                <SectionTitle>Exercícios da sessão</SectionTitle>
                <ExerciseSelector
                    count={selectedExerciseCount}
                    onPress={() => navigation.navigate('AdicionarExercicios')}
                />

                {/* Área para anotações do plano de tratamento e objetivos da sessão. */}
                <SectionTitle>Objetivo e observações</SectionTitle>
                <TextInput
                    multiline
                    placeholder="Descreva o objetivo da sessão ou adicione uma observação..."
                    placeholderTextColor="#96A4B8"
                    style={styles.notesInput}
                    textAlignVertical="top"
                />

                {/* Card com interruptor para notificar o paciente sobre o agendamento. */}
                <View style={styles.notificationCard}>
                    <Feather name="bell" size={25} color="#1471E6" />
                    <View style={styles.flexContent}>
                        <Text style={styles.cardTitle}>Notificar o paciente</Text>
                        <Text style={styles.cardDescription}>Enviar data e horário da sessão</Text>
                    </View>
                    <Switch
                        onValueChange={setShouldNotifyPatient}
                        thumbColor="#FFFFFF"
                        trackColor={{ false: '#CBD8E8', true: '#1471E6' }}
                        value={shouldNotifyPatient}
                    />
                </View>

                {/* Banner informativo de confirmação na agenda. */}
                <View style={styles.infoBanner}>
                    <Feather name="info" size={19} color="#1471E6" />
                    <Text style={styles.infoText}>
                        A sessão será adicionada à agenda do paciente.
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

// Subcomponente de título de seção em negrito.
function SectionTitle({ children }) {
    return <Text style={styles.sectionTitle}>{children}</Text>;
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

// Subcomponente do seletor de exercícios com contador e botão de mais (+).
function ExerciseSelector({ count, onPress }) {
    const description = count
        ? `${count} exercícios selecionados`
        : 'Nenhum exercício selecionado';

    return (
        <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.exerciseSelector}>
            <View style={styles.exerciseIcon}>
                <Feather name="activity" size={22} color="#44566D" />
            </View>
            <View style={styles.flexContent}>
                <Text style={styles.cardTitle}>Adicionar exercícios</Text>
                <Text style={styles.cardDescription}>{description}</Text>
            </View>
            <View style={styles.addIconButton}>
                <Feather name="plus" size={27} color="#FFFFFF" />
            </View>
        </TouchableOpacity>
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
        paddingBottom: 18,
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
    sectionTitle: {
        color: '#09245A',
        fontSize: 17,
        fontWeight: '800',
        marginBottom: 10,
        marginTop: 4,
    },
    exerciseSelector: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD8E8',
        borderRadius: 11,
        borderWidth: 1,
        flexDirection: 'row',
        height: 75,
        marginBottom: 25,
        paddingHorizontal: 12,
    },
    exerciseIcon: {
        alignItems: 'center',
        backgroundColor: '#E8F1FF',
        borderRadius: 22,
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    flexContent: {
        flex: 1,
        marginLeft: 12,
    },
    cardTitle: {
        color: '#10264A',
        fontSize: 14,
        fontWeight: '800',
    },
    cardDescription: {
        color: '#718096',
        fontSize: 11,
        marginTop: 5,
    },
    addIconButton: {
        alignItems: 'center',
        backgroundColor: '#1471E6',
        borderRadius: 19,
        height: 38,
        justifyContent: 'center',
        width: 38,
    },
    notesInput: {
        backgroundColor: '#FFFFFF',
        borderColor: '#1471E6',
        borderRadius: 11,
        borderWidth: 2,
        color: '#334155',
        fontSize: 14,
        height: 108,
        padding: 13,
    },
    notificationCard: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E0E8F1',
        borderRadius: 11,
        borderWidth: 1,
        flexDirection: 'row',
        marginTop: 18,
        padding: 12,
    },
    infoBanner: {
        alignItems: 'center',
        backgroundColor: '#E8F2FF',
        borderRadius: 11,
        flexDirection: 'row',
        marginTop: 18,
        padding: 13,
    },
    infoText: {
        color: '#1471E6',
        fontSize: 11,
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
});
