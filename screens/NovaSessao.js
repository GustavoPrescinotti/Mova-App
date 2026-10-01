import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NovaSessao({ navigation, route }) {
    const [shouldNotifyPatient, setShouldNotifyPatient] = useState(true);
    const selectedExerciseCount = route.params?.selectedCount || 0;

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <PageHeader title="Nova sessão" onBack={() => navigation.goBack()} />

            <ScrollView contentContainerStyle={styles.content}>
                <SelectField label="Paciente" placeholder="Selecionar paciente" />

                <View style={styles.fieldRow}>
                    <View style={styles.halfField}>
                        <DisplayField icon="calendar" label="Data da sessão" placeholder="dd/mm/aaaa" />
                    </View>
                    <View style={styles.halfField}>
                        <DisplayField icon="clock" label="Horário" placeholder="00:00" />
                    </View>
                </View>

                <View style={styles.fieldRow}>
                    <View style={styles.halfField}>
                        <SelectField icon="clock" label="Duração" placeholder="45 minutos" />
                    </View>
                    <View style={styles.halfField}>
                        <SelectField icon="clipboard" label="Tipo de sessão" placeholder="Avaliação" />
                    </View>
                </View>

                <SectionTitle>Exercícios da sessão</SectionTitle>
                <ExerciseSelector
                    count={selectedExerciseCount}
                    onPress={() => navigation.navigate('AdicionarExercicios')}
                />

                <SectionTitle>Objetivo e observações</SectionTitle>
                <TextInput
                    multiline
                    placeholder="Descreva o objetivo da sessão ou adicione uma observação..."
                    placeholderTextColor="#96A4B8"
                    style={styles.notesInput}
                    textAlignVertical="top"
                />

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

                <View style={styles.infoBanner}>
                    <Feather name="info" size={19} color="#1471E6" />
                    <Text style={styles.infoText}>
                        A sessão será adicionada à agenda do paciente.
                    </Text>
                </View>

                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => navigation.goBack()}
                    style={styles.submitButton}
                >
                    <Feather name="calendar" size={22} color="#FFFFFF" />
                    <Text style={styles.submitText}>Agendar sessão</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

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

function SectionTitle({ children }) {
    return <Text style={styles.sectionTitle}>{children}</Text>;
}

function DisplayField({ label, icon, placeholder }) {
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.fieldControl}>
                <Feather name={icon} size={20} color="#62718A" />
                <Text style={styles.fieldPlaceholder}>{placeholder}</Text>
            </View>
        </View>
    );
}

function SelectField({ label, icon, placeholder }) {
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <TouchableOpacity activeOpacity={0.8} style={styles.fieldControl}>
                {icon ? <Feather name={icon} size={20} color="#62718A" /> : null}
                <Text style={styles.fieldPlaceholder}>{placeholder}</Text>
                <Feather name="chevron-down" size={21} color="#62718A" />
            </TouchableOpacity>
        </View>
    );
}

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
