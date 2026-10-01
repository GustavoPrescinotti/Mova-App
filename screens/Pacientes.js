import { Feather } from '@expo/vector-icons';
import React, { useCallback, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../components/AppLogo/AppLogo';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import { listPatients } from '../services/fisioterapeuta/pacientes';

const FILTER_OPTIONS = ['Todos', 'Ativos', 'Inativos'];

function mapPatient(patient, index) {
    const initials = String(patient.nome || '')
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join('')
        .toUpperCase();

    const avatarColors = ['#DDEBFF', '#F3EAFE', '#E7F8F0'];

    return {
        id: patient.id_usuario,
        name: patient.nome,
        email: patient.email,
        cpf: patient.cpf,
        birthDate: patient.data_nascimento || '',
        active: Number(patient.status) === 0,
        status: Number(patient.status) === 0 ? 'Ativo' : 'Inativo',
        initials: initials || 'P',
        avatarColor: avatarColors[index % avatarColors.length],
    };
}

export default function Pacientes({ navigation }) {
    const [searchText, setSearchText] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('Todos');
    const [patients, setPatients] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');

    const loadPatients = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await listPatients();
            setPatients((response.pacientes || []).map(mapPatient));
            setErrorMessage('');
        } catch (error) {
            setErrorMessage(error.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useFocusEffect(useCallback(() => {
        loadPatients();
    }, [loadPatients]));

    const filteredPatients = useMemo(() => {
        const query = searchText.trim().toLocaleLowerCase('pt-BR');

        return patients.filter((patient) => {
            const matchesSearch = !query
                || patient.name.toLocaleLowerCase('pt-BR').includes(query);
            const matchesFilter = selectedFilter === 'Todos'
                || (selectedFilter === 'Ativos' && patient.active)
                || (selectedFilter === 'Inativos' && !patient.active);

            return matchesSearch && matchesFilter;
        });
    }, [patients, searchText, selectedFilter]);

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6FAFD" />
            <ProfessionalHeader navigation={navigation} />

            <ScrollView
                bounces={false}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.title}>Pacientes</Text>
                <SearchField value={searchText} onChangeText={setSearchText} />

                <View style={styles.filtersRow}>
                    <View style={styles.filters}>
                        {FILTER_OPTIONS.map((filter) => (
                            <FilterButton
                                key={filter}
                                label={filter}
                                selected={selectedFilter === filter}
                                onPress={() => setSelectedFilter(filter)}
                            />
                        ))}
                    </View>

                    <TouchableOpacity
                        accessibilityLabel="Adicionar paciente"
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('CadastrarPaciente')}
                        style={styles.addButton}
                    >
                        <Feather name="plus" size={25} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                <View style={styles.patientList}>
                    {isLoading ? <ActivityIndicator color="#1471E6" /> : null}
                    {errorMessage ? (
                        <TouchableOpacity onPress={loadPatients} style={styles.errorBanner}>
                            <Text style={styles.errorText}>{errorMessage}</Text>
                            <Feather name="refresh-cw" size={16} color="#B42318" />
                        </TouchableOpacity>
                    ) : null}
                    {filteredPatients.map((patient) => (
                        <PatientCard
                            key={patient.id}
                            patient={patient}
                            onPress={() => navigation.navigate('EditarPaciente', { patient })}
                        />
                    ))}

                    {!isLoading && !errorMessage && !filteredPatients.length ? (
                        <Text style={styles.emptyText}>Nenhum paciente encontrado.</Text>
                    ) : null}
                </View>
            </ScrollView>

            <MenuFisioterapeuta activeTab="Pacientes" navigation={navigation} />
        </SafeAreaView>
    );
}

function ProfessionalHeader({ navigation }) {
    return (
        <View style={styles.header}>
            <TouchableOpacity
                accessibilityLabel="Voltar ao painel"
                activeOpacity={0.8}
                onPress={() => navigation.navigate('DashboardFisioterapeuta')}
                style={styles.profileButton}
            >
                <Feather name="user" size={20} color="#075FC5" />
            </TouchableOpacity>
            <AppLogo style={styles.logo} />
            <TouchableOpacity
                accessibilityLabel="Notificações"
                activeOpacity={0.8}
                style={styles.notificationButton}
            >
                <Feather name="bell" size={20} color="#075FC5" />
            </TouchableOpacity>
        </View>
    );
}

function SearchField({ value, onChangeText }) {
    return (
        <View style={styles.searchField}>
            <Feather name="search" size={20} color="#617087" />
            <TextInput
                accessibilityLabel="Buscar paciente"
                autoCapitalize="words"
                onChangeText={onChangeText}
                placeholder="Buscar paciente"
                placeholderTextColor="#8B98A9"
                style={styles.searchInput}
                value={value}
            />
        </View>
    );
}

function FilterButton({ label, selected, onPress }) {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            style={[styles.filter, selected && styles.filterActive]}
        >
            <Text style={[styles.filterText, selected && styles.filterTextActive]}>
                {label}
            </Text>
        </TouchableOpacity>
    );
}

function PatientCard({ patient, onPress }) {
    return (
        <TouchableOpacity activeOpacity={0.84} onPress={onPress} style={styles.patientCard}>
            <View style={styles.patientHeader}>
                <View style={[styles.patientAvatar, { backgroundColor: patient.avatarColor }]}>
                    <Text style={styles.avatarText}>{patient.initials}</Text>
                </View>

                <View style={styles.patientHeaderInfo}>
                    <View style={styles.nameRow}>
                        <Text numberOfLines={1} style={styles.patientName}>
                            {patient.name}
                        </Text>
                        <View style={styles.moreButton}>
                            <Feather name="more-horizontal" size={20} color="#516074" />
                        </View>
                    </View>
                    <Text style={styles.treatment}>{patient.email}</Text>
                    <View style={styles.statusPill}>
                        <Text style={styles.statusText}>{patient.status}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.sessionRow}>
                <Feather name="calendar" size={15} color="#617087" />
                <Text style={styles.sessionText}>CPF: {patient.cpf}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F6FAFD',
        flex: 1,
    },
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 64,
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    profileButton: {
        alignItems: 'center',
        backgroundColor: '#E8F2FF',
        borderRadius: 20,
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    logo: {
        height: 43,
        left: '50%',
        position: 'absolute',
        transform: [{ translateX: -42 }],
        width: 84,
    },
    notificationButton: {
        alignItems: 'center',
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    content: {
        paddingBottom: 24,
        paddingHorizontal: 16,
        paddingTop: 10,
    },
    title: {
        color: '#171C1F',
        fontSize: 25,
        fontWeight: '800',
        marginBottom: 15,
    },
    searchField: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#DFE3E6',
        borderRadius: 8,
        borderWidth: 1,
        flexDirection: 'row',
        height: 48,
        paddingHorizontal: 15,
    },
    searchInput: {
        color: '#283544',
        flex: 1,
        fontSize: 14,
        height: '100%',
        marginLeft: 10,
    },
    filtersRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 14,
    },
    filters: {
        flexDirection: 'row',
        gap: 10,
    },
    filter: {
        alignItems: 'center',
        borderColor: '#C5C6CD',
        borderRadius: 21,
        borderWidth: 1,
        height: 42,
        justifyContent: 'center',
        paddingHorizontal: 17,
    },
    filterActive: {
        backgroundColor: '#D6E3FA',
        borderColor: '#D6E3FA',
    },
    filterText: {
        color: '#4D596A',
        fontSize: 12,
        fontWeight: '600',
    },
    filterTextActive: {
        color: '#0058BC',
        fontWeight: '700',
    },
    addButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 12,
        height: 56,
        justifyContent: 'center',
        width: 56,
    },
    patientList: {
        gap: 16,
        marginTop: 24,
    },
    patientCard: {
        backgroundColor: '#FFFFFF',
        borderColor: '#DFE3E6',
        borderRadius: 12,
        borderWidth: 1,
        elevation: 1,
        minHeight: 195,
        padding: 17,
        shadowColor: '#9AA9BA',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
    },
    patientHeader: {
        flexDirection: 'row',
    },
    patientAvatar: {
        alignItems: 'center',
        borderColor: '#EAEEF1',
        borderRadius: 24,
        borderWidth: 2,
        height: 48,
        justifyContent: 'center',
        width: 48,
    },
    avatarText: {
        color: '#324A70',
        fontSize: 15,
        fontWeight: '800',
    },
    patientHeaderInfo: {
        flex: 1,
        marginLeft: 15,
    },
    nameRow: {
        alignItems: 'center',
        flexDirection: 'row',
    },
    patientName: {
        color: '#172239',
        flex: 1,
        fontSize: 16,
        fontWeight: '800',
    },
    moreButton: {
        alignItems: 'center',
        height: 27,
        justifyContent: 'center',
        width: 27,
    },
    treatment: {
        color: '#64748B',
        fontSize: 12,
        marginTop: 3,
    },
    statusPill: {
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(112, 251, 187, 0.3)',
        borderRadius: 14,
        height: 28,
        justifyContent: 'center',
        marginTop: 8,
        paddingHorizontal: 10,
    },
    statusText: {
        color: '#087C53',
        fontSize: 11,
        fontWeight: '700',
    },
    sessionRow: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 6,
        marginTop: 17,
    },
    sessionText: {
        color: '#617087',
        fontSize: 12,
        fontWeight: '600',
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
    },
    progressLabel: {
        color: '#4D596A',
        fontSize: 12,
        fontWeight: '600',
    },
    progressValue: {
        color: '#0058BC',
        fontSize: 12,
        fontWeight: '800',
    },
    progressTrack: {
        backgroundColor: '#EAEEF1',
        borderRadius: 4,
        height: 8,
        marginTop: 8,
        overflow: 'hidden',
    },
    progressFill: {
        borderRadius: 4,
        height: '100%',
    },
    emptyText: {
        color: '#64748B',
        fontSize: 14,
        marginTop: 20,
        textAlign: 'center',
    },
    errorBanner: {
        alignItems: 'center',
        backgroundColor: '#FEF3F2',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 10,
        padding: 12,
    },
    errorText: {
        color: '#B42318',
        flex: 1,
        fontSize: 12,
    },
});
