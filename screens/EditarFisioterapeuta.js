import { Text } from '../components/AccessibleText';
import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import MaskInput, { Masks } from 'react-native-mask-input';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton/CustomButton';
import CustomInput from '../components/CustomInput/CustomInput';
import PasswordRequirement from '../components/PasswordRequirement/PasswordRequirement';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import { updatePhysiotherapist } from '../services/administrador/fisioterapeutas';

export default function EditarFisioterapeuta({ navigation, route }) {
    const fisio = route?.params?.fisioterapeuta || {};

    const [nome, setNome] = useState(fisio.nome || '');
    const [email, setEmail] = useState(fisio.email || '');
    const [cpf, setCpf] = useState(fisio.cpf || '');
    const [crefito, setCrefito] = useState(fisio.crefito || '');
    const [especialidade, setEspecialidade] = useState(fisio.especialidade || '');
    const [status, setStatus] = useState(fisio.status ?? 0);
    const [senha, setSenha] = useState('');
    const [loading, setLoading] = useState(false);

    const hasMinLength = senha.length >= 8;
    const hasUpperCase = /[A-Z]/.test(senha);
    const hasLowerCase = /[a-z]/.test(senha);
    const hasNumber = /[0-9]/.test(senha);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(senha);
    const isPasswordValid = hasMinLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;

    const handleSubmit = async () => {
        if (!nome.trim()) {
            Alert.alert('Campo obrigatório', 'Informe o nome completo do fisioterapeuta.');
            return;
        }
        if (!email.trim()) {
            Alert.alert('Campo obrigatório', 'Informe o e-mail do fisioterapeuta.');
            return;
        }
        const cleanCpf = cpf.replace(/\D/g, '');
        if (cleanCpf.length !== 11) {
            Alert.alert('CPF inválido', 'Informe um CPF válido com 11 dígitos.');
            return;
        }
        if (!crefito.trim()) {
            Alert.alert('Campo obrigatório', 'Informe o registro do CREFITO.');
            return;
        }
        if (senha.trim() && !isPasswordValid) {
            Alert.alert('Senha fraca', 'A nova senha não atende aos requisitos mínimos de segurança.');
            return;
        }

        try {
            setLoading(true);
            await updatePhysiotherapist(fisio.id_usuario, {
                nome: nome.trim(),
                email: email.trim(),
                cpf: cleanCpf,
                crefito: crefito.trim(),
                especialidade: especialidade.trim(),
                status,
                senha: senha.trim() || undefined,
            });

            Alert.alert('Sucesso', 'Fisioterapeuta atualizado com sucesso!', [
                { text: 'OK', onPress: () => navigation.goBack() },
            ]);
        } catch (error) {
            Alert.alert('Erro ao atualizar', error.message || 'Não foi possível salvar as alterações.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />
            <ScreenHeader navigation={navigation} title="Editar Fisioterapeuta" />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.keyboardContainer}
            >
                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    <Text style={styles.sectionTitle}>Dados Cadastrais</Text>

                    <CustomInput
                        autoCapitalize="words"
                        iconName="user"
                        label="Nome completo"
                        onChangeText={setNome}
                        placeholder="Nome do fisioterapeuta"
                        value={nome}
                    />

                    <CustomInput
                        autoCapitalize="none"
                        iconName="mail"
                        keyboardType="email-address"
                        label="E-mail"
                        onChangeText={setEmail}
                        placeholder="fisioterapeuta@exemplo.com"
                        value={email}
                    />

                    <CustomInput
                        InputComponent={MaskInput}
                        iconName="credit-card"
                        keyboardType="number-pad"
                        label="CPF"
                        mask={Masks.BRL_CPF}
                        maxLength={14}
                        onChangeText={setCpf}
                        placeholder="000.000.000-00"
                        value={cpf}
                    />

                    <CustomInput
                        autoCapitalize="characters"
                        iconName="award"
                        label="CREFITO"
                        onChangeText={setCrefito}
                        placeholder="Registro CREFITO"
                        value={crefito}
                    />

                    <CustomInput
                        autoCapitalize="words"
                        iconName="bookmark"
                        label="Especialidade"
                        onChangeText={setEspecialidade}
                        placeholder="Ex: Ortopedia, Traumato"
                        value={especialidade}
                    />

                    <Text style={styles.fieldLabel}>Status da Conta</Text>
                    <View style={styles.statusSwitchRow}>
                        <TouchableOpacity
                            onPress={() => setStatus(0)}
                            style={[styles.statusOption, status === 0 && styles.statusOptionActive]}
                        >
                            <Feather name="check-circle" size={16} color={status === 0 ? '#15803D' : '#64748B'} />
                            <Text style={[styles.statusOptionText, status === 0 && styles.statusOptionTextActive]}>
                                Ativo
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setStatus(1)}
                            style={[styles.statusOption, status === 1 && styles.statusOptionInactive]}
                        >
                            <Feather name="slash" size={16} color={status === 1 ? '#B42318' : '#64748B'} />
                            <Text style={[styles.statusOptionText, status === 1 && styles.statusOptionTextInactive]}>
                                Inativo
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Redefinir Senha (opcional)</Text>
                    <Text style={styles.sectionSubtitle}>Deixe em branco para manter a senha atual do profissional.</Text>

                    <CustomInput
                        autoCapitalize="none"
                        iconName="lock"
                        isPassword
                        label="Nova senha (opcional)"
                        onChangeText={setSenha}
                        placeholder="Digite se desejar alterar a senha"
                        value={senha}
                    />

                    {!!senha && (
                        <View style={styles.requirementsBox}>
                            <Text style={styles.requirementsTitle}>Requisitos da nova senha:</Text>
                            <PasswordRequirement met={hasMinLength} text="Pelo menos 8 caracteres" />
                            <PasswordRequirement met={hasUpperCase} text="Pelo menos 1 letra maiúscula" />
                            <PasswordRequirement met={hasLowerCase} text="Pelo menos 1 letra minúscula" />
                            <PasswordRequirement met={hasNumber} text="Pelo menos 1 número" />
                            <PasswordRequirement met={hasSpecialChar} text="Pelo menos 1 caractere especial (!@#$...)" />
                        </View>
                    )}

                    <CustomButton
                        disabled={loading}
                        loading={loading}
                        onPress={handleSubmit}
                        style={styles.submitButton}
                        title="Salvar Alterações"
                    />
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F6F9FD' },
    keyboardContainer: { flex: 1 },
    content: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 36 },
    sectionTitle: { color: '#101E36', fontSize: 16, fontWeight: '800', marginBottom: 4 },
    sectionSubtitle: { color: '#64748B', fontSize: 13, marginBottom: 16 },
    fieldLabel: { color: '#334155', fontSize: 13, fontWeight: '700', marginBottom: 8, marginTop: 4 },
    statusSwitchRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
    statusOption: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 12,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    statusOptionActive: { borderColor: '#15803D', backgroundColor: '#DCFCE7' },
    statusOptionInactive: { borderColor: '#B42318', backgroundColor: '#FEE2E2' },
    statusOptionText: { fontSize: 14, fontWeight: '600', color: '#64748B' },
    statusOptionTextActive: { color: '#15803D', fontWeight: '700' },
    statusOptionTextInactive: { color: '#B42318', fontWeight: '700' },
    requirementsBox: {
        backgroundColor: '#F1F5F9',
        padding: 14,
        borderRadius: 12,
        marginBottom: 24,
        marginTop: -6,
    },
    requirementsTitle: { fontSize: 13, fontWeight: '700', color: '#334155', marginBottom: 8 },
    submitButton: { marginTop: 12 },
});
