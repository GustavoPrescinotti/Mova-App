// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import React, { useEffect, useState } from 'react';
import React, { useEffect, useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StatusBar,
    StatusBar,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import MaskInput, { Masks } from 'react-native-mask-input';
import MaskInput, { Masks } from 'react-native-mask-input';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import CustomButton from '../components/CustomButton/CustomButton';
import CustomButton from '../components/CustomButton/CustomButton';
// Importa os módulos ou valores indicados: import CustomInput from '../components/CustomInput/CustomInput';
import CustomInput from '../components/CustomInput/CustomInput';
// Importa os módulos ou valores indicados: import PasswordRequirement from '../components/PasswordRequirement/PasswordRequirement';
import PasswordRequirement from '../components/PasswordRequirement/PasswordRequirement';
// Importa os módulos ou valores indicados: import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
// Importa os módulos ou valores indicados: import { updateAdmin } from '../services/administrador/administradores';
import { updateAdmin } from '../services/administrador/administradores';
// Importa os módulos ou valores indicados: import { getSession } from '../services/usuario/usuarioStorage';
import { getSession } from '../services/usuario/usuarioStorage';

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function EditarAdministrador({ navigation, route }) {
export default function EditarAdministrador({ navigation, route }) {
    // Declara ou atualiza os dados usados por este trecho: const admin = route?.params?.admin || {};
    const admin = route?.params?.admin || {};

    // Declara ou atualiza os dados usados por este trecho: const [nome, setNome] = useState(admin.nome || '');
    const [nome, setNome] = useState(admin.nome || '');
    // Declara ou atualiza os dados usados por este trecho: const [email, setEmail] = useState(admin.email || '');
    const [email, setEmail] = useState(admin.email || '');
    // Declara ou atualiza os dados usados por este trecho: const [cpf, setCpf] = useState(admin.cpf || '');
    const [cpf, setCpf] = useState(admin.cpf || '');
    // Declara ou atualiza os dados usados por este trecho: const [status, setStatus] = useState(admin.status ?? 0);
    const [status, setStatus] = useState(admin.status ?? 0);
    // Declara ou atualiza os dados usados por este trecho: const [senha, setSenha] = useState('');
    const [senha, setSenha] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [currentUserId, setCurrentUserId] = useState(null);
    const [currentUserId, setCurrentUserId] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [loading, setLoading] = useState(false);
    const [loading, setLoading] = useState(false);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Continua a instrução iniciada nas linhas anteriores: getSession().then((session) => {
        getSession().then((session) => {
            // Continua a instrução iniciada nas linhas anteriores: setCurrentUserId(session?.user?.id || null);
            setCurrentUserId(session?.user?.id || null);
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Declara ou atualiza os dados usados por este trecho: const isSelf = currentUserId && Number(admin.id_usuario) === Number(currentUserId);
    const isSelf = currentUserId && Number(admin.id_usuario) === Number(currentUserId);

    // Declara ou atualiza os dados usados por este trecho: const hasMinLength = senha.length >= 8;
    const hasMinLength = senha.length >= 8;
    // Declara ou atualiza os dados usados por este trecho: const hasUpperCase = /[A-Z]/.test(senha);
    const hasUpperCase = /[A-Z]/.test(senha);
    // Declara ou atualiza os dados usados por este trecho: const hasLowerCase = /[a-z]/.test(senha);
    const hasLowerCase = /[a-z]/.test(senha);
    // Declara ou atualiza os dados usados por este trecho: const hasNumber = /[0-9]/.test(senha);
    const hasNumber = /[0-9]/.test(senha);
    // Declara ou atualiza os dados usados por este trecho: const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(senha);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(senha);
    // Declara ou atualiza os dados usados por este trecho: const isPasswordValid = hasMinLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;
    const isPasswordValid = hasMinLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;

    // Declara ou atualiza os dados usados por este trecho: const handleSubmit = async () => {
    const handleSubmit = async () => {
        // Controla este caminho condicional: if (!nome.trim()) {
        if (!nome.trim()) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Campo obrigatório', 'Informe o nome do administrador.');
            Alert.alert('Campo obrigatório', 'Informe o nome do administrador.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (!email.trim()) {
        if (!email.trim()) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Campo obrigatório', 'Informe o e-mail do administrador.');
            Alert.alert('Campo obrigatório', 'Informe o e-mail do administrador.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Declara ou atualiza os dados usados por este trecho: const cleanCpf = cpf.replace(/\D/g, '');
        const cleanCpf = cpf.replace(/\D/g, '');
        // Controla este caminho condicional: if (cleanCpf.length !== 11) {
        if (cleanCpf.length !== 11) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('CPF inválido', 'Informe um CPF válido com 11 dígitos.');
            Alert.alert('CPF inválido', 'Informe um CPF válido com 11 dígitos.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (isSelf && status === 1) {
        if (isSelf && status === 1) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Operação bloqueada', 'Você não pode inativar sua própria conta de administrador.');
            Alert.alert('Operação bloqueada', 'Você não pode inativar sua própria conta de administrador.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (senha.trim() && !isPasswordValid) {
        if (senha.trim() && !isPasswordValid) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Senha fraca', 'A nova senha não atende aos requisitos mínimos de segurança.');
            Alert.alert('Senha fraca', 'A nova senha não atende aos requisitos mínimos de segurança.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Continua a instrução iniciada nas linhas anteriores: setLoading(true);
            setLoading(true);
            // Aguarda a conclusão da operação assíncrona: await updateAdmin(admin.id_usuario, {
            await updateAdmin(admin.id_usuario, {
                // Continua a instrução iniciada nas linhas anteriores: nome: nome.trim(),
                nome: nome.trim(),
                // Continua a instrução iniciada nas linhas anteriores: email: email.trim(),
                email: email.trim(),
                // Continua a instrução iniciada nas linhas anteriores: cpf: cleanCpf,
                cpf: cleanCpf,
                // Continua a instrução iniciada nas linhas anteriores: status,
                status,
                // Continua a instrução iniciada nas linhas anteriores: senha: senha.trim() || undefined,
                senha: senha.trim() || undefined,
            // Fecha a estrutura aberta nas linhas anteriores.
            });

            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Sucesso', 'Administrador atualizado com sucesso!', [
            Alert.alert('Sucesso', 'Administrador atualizado com sucesso!', [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'OK', onPress: () => navigation.goBack() },
                { text: 'OK', onPress: () => navigation.goBack() },
            // Fecha a estrutura aberta nas linhas anteriores.
            ]);
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Erro ao atualizar', error.message || 'Não foi possível salvar as alterações.');
            Alert.alert('Erro ao atualizar', error.message || 'Não foi possível salvar as alterações.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setLoading(false);
            setLoading(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />
            <ScreenHeader navigation={navigation} title="Editar Administrador" />

                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    <Text style={styles.sectionTitle}>Identificação do Administrador</Text>

                    <CustomInput
                        autoCapitalize="words"
                        iconName="user"
                        label="Nome completo"
                        onChangeText={setNome}
                        placeholder="Nome do administrador"
                        value={nome}
                    />

                    <CustomInput
                        autoCapitalize="none"
                        iconName="mail"
                        keyboardType="email-address"
                        label="E-mail"
                        onChangeText={setEmail}
                        placeholder="admin@mova.com"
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
                            disabled={isSelf}
                            onPress={() => setStatus(1)}
                            style={[
                                styles.statusOption,
                                status === 1 && styles.statusOptionInactive,
                                isSelf && styles.statusOptionDisabled,
                            ]}
                        >
                            <Feather name="slash" size={16} color={status === 1 ? '#B42318' : '#64748B'} />
                            <Text style={[styles.statusOptionText, status === 1 && styles.statusOptionTextInactive]}>
                                Inativo
                            </Text>
                        </TouchableOpacity>
                    </View>
                    {isSelf && (
                        <Text style={styles.selfWarning}>
                            Você está conectado nesta conta e não pode inativar a si mesmo.
                        </Text>
                    )}

                    <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Redefinir Senha (opcional)</Text>
                    <Text style={styles.sectionSubtitle}>Deixe em branco caso deseje manter a senha atual.</Text>

                    <CustomInput
                        autoCapitalize="none"
                        iconName="lock"
                        isPassword
                        label="Nova senha (opcional)"
                        onChangeText={setSenha}
                        placeholder="Digite uma nova senha"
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
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: safeArea: { flex: 1, backgroundColor: '#F6F9FD' },
    safeArea: { flex: 1, backgroundColor: '#F6F9FD' },
    // Continua a instrução iniciada nas linhas anteriores: content: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 36 },
    content: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 36 },
    // Continua a instrução iniciada nas linhas anteriores: sectionTitle: { color: '#101E36', fontSize: 16, fontWeight: '800', marginBottom: 4 },
    sectionTitle: { color: '#101E36', fontSize: 16, fontWeight: '800', marginBottom: 4 },
    // Continua a instrução iniciada nas linhas anteriores: sectionSubtitle: { color: '#64748B', fontSize: 13, marginBottom: 16 },
    sectionSubtitle: { color: '#64748B', fontSize: 13, marginBottom: 16 },
    // Continua a instrução iniciada nas linhas anteriores: fieldLabel: { color: '#334155', fontSize: 13, fontWeight: '700', marginBottom: 8, marginTop: 4 },
    fieldLabel: { color: '#334155', fontSize: 13, fontWeight: '700', marginBottom: 8, marginTop: 4 },
    // Continua a instrução iniciada nas linhas anteriores: statusSwitchRow: { flexDirection: 'row', gap: 12, marginBottom: 8 },
    statusSwitchRow: { flexDirection: 'row', gap: 12, marginBottom: 8 },
    // Continua a instrução iniciada nas linhas anteriores: statusOption: {
    statusOption: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 12,
        paddingVertical: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusOptionActive: { borderColor: '#15803D', backgroundColor: '#DCFCE7' },
    statusOptionActive: { borderColor: '#15803D', backgroundColor: '#DCFCE7' },
    // Continua a instrução iniciada nas linhas anteriores: statusOptionInactive: { borderColor: '#B42318', backgroundColor: '#FEE2E2' },
    statusOptionInactive: { borderColor: '#B42318', backgroundColor: '#FEE2E2' },
    // Continua a instrução iniciada nas linhas anteriores: statusOptionDisabled: { opacity: 0.5 },
    statusOptionDisabled: { opacity: 0.5 },
    // Continua a instrução iniciada nas linhas anteriores: statusOptionText: { fontSize: 14, fontWeight: '600', color: '#64748B' },
    statusOptionText: { fontSize: 14, fontWeight: '600', color: '#64748B' },
    // Continua a instrução iniciada nas linhas anteriores: statusOptionTextActive: { color: '#15803D', fontWeight: '700' },
    statusOptionTextActive: { color: '#15803D', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: statusOptionTextInactive: { color: '#B42318', fontWeight: '700' },
    statusOptionTextInactive: { color: '#B42318', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: selfWarning: { color: '#64748B', fontSize: 12, marginBottom: 16 },
    selfWarning: { color: '#64748B', fontSize: 12, marginBottom: 16 },
    // Continua a instrução iniciada nas linhas anteriores: requirementsBox: {
    requirementsBox: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F5F9',
        backgroundColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: padding: 14,
        padding: 14,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 24,
        marginBottom: 24,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: -6,
        marginTop: -6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: requirementsTitle: { fontSize: 13, fontWeight: '700', color: '#334155', marginBottom: 8 },
    requirementsTitle: { fontSize: 13, fontWeight: '700', color: '#334155', marginBottom: 8 },
    // Continua a instrução iniciada nas linhas anteriores: submitButton: { marginTop: 12 },
    submitButton: { marginTop: 12 },
// Fecha a estrutura aberta nas linhas anteriores.
});
