// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importa os ícones Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa o React e o hook useState para gerenciar as senhas digitadas e visibilidade.
// Importa os módulos ou valores indicados: import React, { useState } from 'react';
import React, { useState } from 'react';
// Importa componentes visuais nativos para diálogo modal e formulário com teclado.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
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
// Importa SafeAreaView para respeitar os limites de tela no modal.
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o campo customizado com ícone de cadeado e alternador de olho.
// Importa os módulos ou valores indicados: import PasswordInput from '../components/PasswordInput/PasswordInput';
import PasswordInput from '../components/PasswordInput/PasswordInput';
// Importa o serviço que envia a requisição de alteração de senha autenticada.
// Importa os módulos ou valores indicados: import { changeUserPassword } from '../services/usuario/perfil';
import { changeUserPassword } from '../services/usuario/perfil';

// Modal transparente para alteração imediata da senha de acesso do usuário.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function AlterarSenha({ navigation }) {
export default function AlterarSenha({ navigation }) {
    // Guarda o texto da senha atual.
    // Declara ou atualiza os dados usados por este trecho: const [currentPassword, setCurrentPassword] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    // Guarda o texto da nova senha desejada.
    // Declara ou atualiza os dados usados por este trecho: const [newPassword, setNewPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    // Guarda o texto de confirmação da nova senha.
    // Declara ou atualiza os dados usados por este trecho: const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    // Controla o mapa de visibilidade independente para cada um dos 3 campos de senha.
    // Declara ou atualiza os dados usados por este trecho: const [visibleFields, setVisibleFields] = useState({});
    const [visibleFields, setVisibleFields] = useState({});
    // Controla o estado de envio para bloquear múltiplos cliques.
    // Declara ou atualiza os dados usados por este trecho: const [isSaving, setIsSaving] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Validações de robustez da nova senha:
    // Pelo menos 8 caracteres de comprimento.
    // Declara ou atualiza os dados usados por este trecho: const hasMinimumLength = newPassword.length >= 8;
    const hasMinimumLength = newPassword.length >= 8;
    // Pelo menos uma letra maiúscula (A-Z).
    // Declara ou atualiza os dados usados por este trecho: const hasUppercase = /[A-Z]/.test(newPassword);
    const hasUppercase = /[A-Z]/.test(newPassword);
    // Pelo menos um dígito numérico (0-9).
    // Declara ou atualiza os dados usados por este trecho: const hasNumber = /\d/.test(newPassword);
    const hasNumber = /\d/.test(newPassword);
    // As duas senhas novas digitadas devem ser rigorosamente idênticas.
    // Declara ou atualiza os dados usados por este trecho: const passwordsMatch = newPassword.length > 0 && newPassword === passwordConfirmation;
    const passwordsMatch = newPassword.length > 0 && newPassword === passwordConfirmation;

    // Alterna a visibilidade (mostrar/ocultar) de um campo específico.
    // Declara ou atualiza os dados usados por este trecho: const toggleVisibility = (field) => {
    const toggleVisibility = (field) => {
        // Continua a instrução iniciada nas linhas anteriores: setVisibleFields((currentFields) => ({ ...currentFields, [field]: !currentFields[field] }));
        setVisibleFields((currentFields) => ({ ...currentFields, [field]: !currentFields[field] }));
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Submete a atualização da senha após validar as regras de segurança.
    // Declara ou atualiza os dados usados por este trecho: const handleSave = async () => {
    const handleSave = async () => {
        // Valida o preenchimento de todos os 3 campos.
        // Controla este caminho condicional: if (!currentPassword || !newPassword || !passwordConfirmation) {
        if (!currentPassword || !newPassword || !passwordConfirmation) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Campos obrigatórios', 'Preencha todos os campos para alterar a senha.');
            Alert.alert('Campos obrigatórios', 'Preencha todos os campos para alterar a senha.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Valida as exigências de complexidade da nova senha.
        // Controla este caminho condicional: if (!hasMinimumLength || !hasUppercase || !hasNumber) {
        if (!hasMinimumLength || !hasUppercase || !hasNumber) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Senha inválida', 'Use pelo menos 8 caracteres, uma letra maiúscula e um número.');
            Alert.alert('Senha inválida', 'Use pelo menos 8 caracteres, uma letra maiúscula e um número.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Valida a correspondência entre nova senha e confirmação.
        // Controla este caminho condicional: if (!passwordsMatch) {
        if (!passwordsMatch) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Senhas diferentes', 'A confirmação deve ser igual à nova senha.');
            Alert.alert('Senhas diferentes', 'A confirmação deve ser igual à nova senha.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Continua a instrução iniciada nas linhas anteriores: setIsSaving(true);
            setIsSaving(true);
            // Chama a API para validar a senha atual e persistir a nova.
            // Aguarda a conclusão da operação assíncrona: await changeUserPassword(currentPassword, newPassword);
            await changeUserPassword(currentPassword, newPassword);
            // Notifica o sucesso e fecha o diálogo modal.
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Senha alterada', 'Sua senha foi atualizada com sucesso.', [
            Alert.alert('Senha alterada', 'Sua senha foi atualizada com sucesso.', [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'OK', onPress: () => navigation?.goBack() },
                { text: 'OK', onPress: () => navigation?.goBack() },
            // Fecha a estrutura aberta nas linhas anteriores.
            ]);
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Exibe mensagem de erro retornada pelo backend (ex: senha atual incorreta).
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível alterar a senha', error.message || 'Tente novamente em instantes.');
            Alert.alert('Não foi possível alterar a senha', error.message || 'Tente novamente em instantes.');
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
        // Camada de fundo semitransparente escurecida (overlay).
        <SafeAreaView style={styles.overlay} edges={['top', 'bottom', 'left', 'right']}>
                <ScrollView
                    bounces={false}
                    contentContainerStyle={styles.overlayContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Caixa de diálogo centralizada em branco. */}
                    <View style={styles.dialog}>
                        {/* Botão X no canto superior direito para fechar o modal. */}
                        <Pressable accessibilityLabel="Fechar" accessibilityRole="button" hitSlop={12} onPress={() => navigation?.goBack()} style={styles.closeButton}>
                            <Feather color="#64748B" name="x" size={25} strokeWidth={1.8} />
                        </Pressable>

                        {/* Título e subtítulo explicativo. */}
                        <Text style={styles.title}>Alterar senha</Text>
                        <Text style={styles.subtitle}>Para sua segurança, confirme sua senha atual antes de criar uma nova.</Text>

                        {/* Campo para a senha atual. */}
                        <PasswordInput label="Senha atual" onChangeText={setCurrentPassword} onToggleVisibility={() => toggleVisibility('current')} placeholder="Digite sua senha atual" secureTextEntry={!visibleFields.current} value={currentPassword} />
                        {/* Campo para a nova senha. */}
                        <PasswordInput label="Nova senha" onChangeText={setNewPassword} onToggleVisibility={() => toggleVisibility('new')} placeholder="Digite sua nova senha" secureTextEntry={!visibleFields.new} value={newPassword} />
                        {/* Campo para confirmação da nova senha. */}
                        <PasswordInput label="Confirmar nova senha" onChangeText={setPasswordConfirmation} onToggleVisibility={() => toggleVisibility('confirmation')} placeholder="Confirme sua nova senha" secureTextEntry={!visibleFields.confirmation} value={passwordConfirmation} />

                        {/* Aviso explicativo das regras mínimas de segurança. */}
                        <Text style={[styles.requirement, newPassword.length > 0 && !hasMinimumLength && styles.requirementInvalid]}>Use pelo menos 8 caracteres, uma letra maiúscula e um número.</Text>

                        {/* Botões de cancelar e salvar. */}
                        <View style={styles.actions}>
                            <Pressable accessibilityRole="button" disabled={isSaving} onPress={() => navigation?.goBack()} style={({ pressed }) => [styles.cancelButton, pressed && styles.cancelPressed]}>
                                <Text style={styles.cancelText}>Cancelar</Text>
                            </Pressable>
                            <Pressable accessibilityRole="button" disabled={isSaving} onPress={handleSave} style={({ pressed }) => [styles.saveButton, pressed && styles.savePressed, isSaving && styles.buttonDisabled]}>
                                {isSaving ? <ActivityIndicator color="#FFFFFF" size="small" /> : <Text style={styles.saveText}>Salvar senha</Text>}
                            </Pressable>
                        </View>
                    </View>
                </ScrollView>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais do modal transparente de alteração de senha.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: overlay: { backgroundColor: 'rgba(15, 23, 42, 0.58)', flex: 1 },
    overlay: { backgroundColor: 'rgba(15, 23, 42, 0.58)', flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: overlayContent: { alignItems: 'center', flexGrow: 1, justifyContent: 'center', paddingHorizontal: 20, paddingV
    overlayContent: { alignItems: 'center', flexGrow: 1, justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 24 },
    // Continua a instrução iniciada nas linhas anteriores: dialog: { backgroundColor: '#FFFFFF', borderRadius: 20, maxWidth: 380, paddingBottom: 24, paddingHorizontal: 2
    dialog: { backgroundColor: '#FFFFFF', borderRadius: 20, maxWidth: 380, paddingBottom: 24, paddingHorizontal: 22, paddingTop: 28, width: '100%' },
    // Continua a instrução iniciada nas linhas anteriores: closeButton: { alignItems: 'center', height: 36, justifyContent: 'center', position: 'absolute', right: 10, to
    closeButton: { alignItems: 'center', height: 36, justifyContent: 'center', position: 'absolute', right: 10, top: 10, width: 36, zIndex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: title: { color: '#0B1B3B', fontSize: 22, fontWeight: '800', letterSpacing: -0.3, textAlign: 'center' },
    title: { color: '#0B1B3B', fontSize: 22, fontWeight: '800', letterSpacing: -0.3, textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: subtitle: { color: '#667085', fontSize: 13, lineHeight: 19, marginBottom: 22, marginTop: 8, paddingHorizontal:
    subtitle: { color: '#667085', fontSize: 13, lineHeight: 19, marginBottom: 22, marginTop: 8, paddingHorizontal: 12, textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: requirement: { color: '#667085', fontSize: 12, lineHeight: 17, marginHorizontal: 2 },
    requirement: { color: '#667085', fontSize: 12, lineHeight: 17, marginHorizontal: 2 },
    // Continua a instrução iniciada nas linhas anteriores: requirementInvalid: { color: '#B42318' },
    requirementInvalid: { color: '#B42318' },
    // Continua a instrução iniciada nas linhas anteriores: actions: { flexDirection: 'row', gap: 12, marginTop: 20 },
    actions: { flexDirection: 'row', gap: 12, marginTop: 20 },
    // Continua a instrução iniciada nas linhas anteriores: cancelButton: { alignItems: 'center', borderColor: '#CDD8E6', borderRadius: 10, borderWidth: 1.2, flex: 1, hei
    cancelButton: { alignItems: 'center', borderColor: '#CDD8E6', borderRadius: 10, borderWidth: 1.2, flex: 1, height: 48, justifyContent: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: cancelPressed: { backgroundColor: '#F8FAFC' },
    cancelPressed: { backgroundColor: '#F8FAFC' },
    // Continua a instrução iniciada nas linhas anteriores: cancelText: { color: '#46546A', fontSize: 14, fontWeight: '800' },
    cancelText: { color: '#46546A', fontSize: 14, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: saveButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 10, flex: 1.08, height: 48, just
    saveButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 10, flex: 1.08, height: 48, justifyContent: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: savePressed: { backgroundColor: '#0F5FCF' },
    savePressed: { backgroundColor: '#0F5FCF' },
    // Continua a instrução iniciada nas linhas anteriores: buttonDisabled: { opacity: 0.72 },
    buttonDisabled: { opacity: 0.72 },
    // Continua a instrução iniciada nas linhas anteriores: saveText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
    saveText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
// Fecha a estrutura aberta nas linhas anteriores.
});
