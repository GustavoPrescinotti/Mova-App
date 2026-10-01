import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PasswordInput from '../components/PasswordInput/PasswordInput';
import { changeUserPassword } from '../services/usuario/perfil';

export default function AlterarSenha({ navigation }) {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [visibleFields, setVisibleFields] = useState({});
    const [isSaving, setIsSaving] = useState(false);

    const hasMinimumLength = newPassword.length >= 8;
    const hasUppercase = /[A-Z]/.test(newPassword);
    const hasNumber = /\d/.test(newPassword);
    const passwordsMatch = newPassword.length > 0 && newPassword === passwordConfirmation;

    const toggleVisibility = (field) => {
        setVisibleFields((currentFields) => ({ ...currentFields, [field]: !currentFields[field] }));
    };

    const handleSave = async () => {
        if (!currentPassword || !newPassword || !passwordConfirmation) {
            Alert.alert('Campos obrigatórios', 'Preencha todos os campos para alterar a senha.');
            return;
        }

        if (!hasMinimumLength || !hasUppercase || !hasNumber) {
            Alert.alert('Senha inválida', 'Use pelo menos 8 caracteres, uma letra maiúscula e um número.');
            return;
        }

        if (!passwordsMatch) {
            Alert.alert('Senhas diferentes', 'A confirmação deve ser igual à nova senha.');
            return;
        }

        try {
            setIsSaving(true);
            await changeUserPassword(currentPassword, newPassword);
            Alert.alert('Senha alterada', 'Sua senha foi atualizada com sucesso.', [
                { text: 'OK', onPress: () => navigation?.goBack() },
            ]);
        } catch (error) {
            Alert.alert('Não foi possível alterar a senha', error.message || 'Tente novamente em instantes.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <SafeAreaView style={styles.overlay} edges={['top', 'bottom', 'left', 'right']}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.keyboardView}>
                <ScrollView
                    bounces={false}
                    contentContainerStyle={styles.overlayContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.dialog}>
                        <Pressable accessibilityLabel="Fechar" accessibilityRole="button" hitSlop={12} onPress={() => navigation?.goBack()} style={styles.closeButton}>
                            <Feather color="#64748B" name="x" size={25} strokeWidth={1.8} />
                        </Pressable>

                        <Text style={styles.title}>Alterar senha</Text>
                        <Text style={styles.subtitle}>Para sua segurança, confirme sua senha atual antes de criar uma nova.</Text>

                        <PasswordInput label="Senha atual" onChangeText={setCurrentPassword} onToggleVisibility={() => toggleVisibility('current')} placeholder="Digite sua senha atual" secureTextEntry={!visibleFields.current} value={currentPassword} />
                        <PasswordInput label="Nova senha" onChangeText={setNewPassword} onToggleVisibility={() => toggleVisibility('new')} placeholder="Digite sua nova senha" secureTextEntry={!visibleFields.new} value={newPassword} />
                        <PasswordInput label="Confirmar nova senha" onChangeText={setPasswordConfirmation} onToggleVisibility={() => toggleVisibility('confirmation')} placeholder="Confirme sua nova senha" secureTextEntry={!visibleFields.confirmation} value={passwordConfirmation} />

                        <Text style={[styles.requirement, newPassword.length > 0 && !hasMinimumLength && styles.requirementInvalid]}>Use pelo menos 8 caracteres, uma letra maiúscula e um número.</Text>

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
