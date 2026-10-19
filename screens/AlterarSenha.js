import { Text } from '../components/AccessibleText';
// Importa os ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o React e o hook useState para gerenciar as senhas digitadas e visibilidade.
import React, { useState } from 'react';
// Importa componentes visuais nativos para diálogo modal e formulário com teclado.
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
// Importa SafeAreaView para respeitar os limites de tela no modal.
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o campo customizado com ícone de cadeado e alternador de olho.
import PasswordInput from '../components/PasswordInput/PasswordInput';
// Importa o serviço que envia a requisição de alteração de senha autenticada.
import { changeUserPassword } from '../services/usuario/perfil';

// Modal transparente para alteração imediata da senha de acesso do usuário.
export default function AlterarSenha({ navigation }) {
    // Guarda o texto da senha atual.
    const [currentPassword, setCurrentPassword] = useState('');
    // Guarda o texto da nova senha desejada.
    const [newPassword, setNewPassword] = useState('');
    // Guarda o texto de confirmação da nova senha.
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    // Controla o mapa de visibilidade independente para cada um dos 3 campos de senha.
    const [visibleFields, setVisibleFields] = useState({});
    // Controla o estado de envio para bloquear múltiplos cliques.
    const [isSaving, setIsSaving] = useState(false);

    // Validações de robustez da nova senha:
    // Pelo menos 8 caracteres de comprimento.
    const hasMinimumLength = newPassword.length >= 8;
    // Pelo menos uma letra maiúscula (A-Z).
    const hasUppercase = /[A-Z]/.test(newPassword);
    // Pelo menos um dígito numérico (0-9).
    const hasNumber = /\d/.test(newPassword);
    // As duas senhas novas digitadas devem ser rigorosamente idênticas.
    const passwordsMatch = newPassword.length > 0 && newPassword === passwordConfirmation;

    // Alterna a visibilidade (mostrar/ocultar) de um campo específico.
    const toggleVisibility = (field) => {
        setVisibleFields((currentFields) => ({ ...currentFields, [field]: !currentFields[field] }));
    };

    // Submete a atualização da senha após validar as regras de segurança.
    const handleSave = async () => {
        // Valida o preenchimento de todos os 3 campos.
        if (!currentPassword || !newPassword || !passwordConfirmation) {
            Alert.alert('Campos obrigatórios', 'Preencha todos os campos para alterar a senha.');
            return;
        }

        // Valida as exigências de complexidade da nova senha.
        if (!hasMinimumLength || !hasUppercase || !hasNumber) {
            Alert.alert('Senha inválida', 'Use pelo menos 8 caracteres, uma letra maiúscula e um número.');
            return;
        }

        // Valida a correspondência entre nova senha e confirmação.
        if (!passwordsMatch) {
            Alert.alert('Senhas diferentes', 'A confirmação deve ser igual à nova senha.');
            return;
        }

        try {
            setIsSaving(true);
            // Chama a API para validar a senha atual e persistir a nova.
            await changeUserPassword(currentPassword, newPassword);
            // Notifica o sucesso e fecha o diálogo modal.
            Alert.alert('Senha alterada', 'Sua senha foi atualizada com sucesso.', [
                { text: 'OK', onPress: () => navigation?.goBack() },
            ]);
        } catch (error) {
            // Exibe mensagem de erro retornada pelo backend (ex: senha atual incorreta).
            Alert.alert('Não foi possível alterar a senha', error.message || 'Tente novamente em instantes.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        // Camada de fundo semitransparente escurecida (overlay).
        <SafeAreaView style={styles.overlay} edges={['top', 'bottom', 'left', 'right']}>
            {/* Ajusta a altura da tela dinamicamente quando o teclado virtual sobe no iOS. */}
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.keyboardView}>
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
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

// Estilos visuais do modal transparente de alteração de senha.
const styles = StyleSheet.create({
    overlay: { backgroundColor: 'rgba(15, 23, 42, 0.58)', flex: 1 },
    keyboardView: { flex: 1 },
    overlayContent: { alignItems: 'center', flexGrow: 1, justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 24 },
    dialog: { backgroundColor: '#FFFFFF', borderRadius: 20, maxWidth: 380, paddingBottom: 24, paddingHorizontal: 22, paddingTop: 28, width: '100%' },
    closeButton: { alignItems: 'center', height: 36, justifyContent: 'center', position: 'absolute', right: 10, top: 10, width: 36, zIndex: 1 },
    title: { color: '#0B1B3B', fontSize: 22, fontWeight: '800', letterSpacing: -0.3, textAlign: 'center' },
    subtitle: { color: '#667085', fontSize: 13, lineHeight: 19, marginBottom: 22, marginTop: 8, paddingHorizontal: 12, textAlign: 'center' },
    requirement: { color: '#667085', fontSize: 12, lineHeight: 17, marginHorizontal: 2 },
    requirementInvalid: { color: '#B42318' },
    actions: { flexDirection: 'row', gap: 12, marginTop: 20 },
    cancelButton: { alignItems: 'center', borderColor: '#CDD8E6', borderRadius: 10, borderWidth: 1.2, flex: 1, height: 48, justifyContent: 'center' },
    cancelPressed: { backgroundColor: '#F8FAFC' },
    cancelText: { color: '#46546A', fontSize: 14, fontWeight: '800' },
    saveButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 10, flex: 1.08, height: 48, justifyContent: 'center' },
    savePressed: { backgroundColor: '#0F5FCF' },
    buttonDisabled: { opacity: 0.72 },
    saveText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
});
