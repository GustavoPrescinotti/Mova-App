import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AlterarSenha({ navigation }) {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [visibleFields, setVisibleFields] = useState({});

    const hasMinimumLength = newPassword.length >= 8;
    const hasUppercase = /[A-Z]/.test(newPassword);
    const hasNumber = /\d/.test(newPassword);
    const passwordsMatch = newPassword.length > 0 && newPassword === passwordConfirmation;

    const toggleVisibility = (field) => {
        setVisibleFields((currentFields) => ({ ...currentFields, [field]: !currentFields[field] }));
    };

    const handleSave = () => {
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

        Alert.alert('Senha validada', 'A nova senha está pronta para ser salva quando o serviço de alteração autenticada estiver disponível.');
    };

    return (
        <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.keyboardView}>
                <Text style={styles.screenLabel}>Alterar Senha</Text>
                <View style={styles.backdrop}>
                    <View style={styles.dialog}>
                        <Pressable accessibilityLabel="Fechar" accessibilityRole="button" hitSlop={12} onPress={() => navigation?.goBack()} style={styles.closeButton}>
                            <Feather color="#64748B" name="x" size={27} strokeWidth={1.7} />
                        </Pressable>

                        <Text style={styles.title}>Alterar senha</Text>
                        <Text style={styles.subtitle}>Para sua segurança, confirme sua senha{`\n`}atual antes de criar uma nova.</Text>

                        <PasswordField label="Senha atual" onChangeText={setCurrentPassword} onToggle={() => toggleVisibility('current')} placeholder="Digite sua senha atual" secureTextEntry={!visibleFields.current} value={currentPassword} />
                        <PasswordField label="Nova senha" onChangeText={setNewPassword} onToggle={() => toggleVisibility('new')} placeholder="Digite sua nova senha" secureTextEntry={!visibleFields.new} value={newPassword} />
                        <PasswordField label="Confirmar nova senha" onChangeText={setPasswordConfirmation} onToggle={() => toggleVisibility('confirmation')} placeholder="Confirme sua nova senha" secureTextEntry={!visibleFields.confirmation} value={passwordConfirmation} />

                        <Text style={[styles.requirement, newPassword.length > 0 && !hasMinimumLength && styles.requirementInvalid]}>Use pelo menos 8 caracteres, uma letra maiúscula{`\n`}e um número.</Text>

                        <View style={styles.actions}>
                            <Pressable accessibilityRole="button" onPress={() => navigation?.goBack()} style={({ pressed }) => [styles.cancelButton, pressed && styles.cancelPressed]}>
                                <Text style={styles.cancelText}>Cancelar</Text>
                            </Pressable>
                            <Pressable accessibilityRole="button" onPress={handleSave} style={({ pressed }) => [styles.saveButton, pressed && styles.savePressed]}>
                                <Text style={styles.saveText}>Salvar senha</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

function PasswordField({ label, onToggle, secureTextEntry, ...inputProps }) {
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.inputBox}>
                <Feather color="#64748B" name="lock" size={21} strokeWidth={1.6} />
                <TextInput accessibilityLabel={label} autoCapitalize="none" autoCorrect={false} placeholderTextColor="#9AA8BC" secureTextEntry={secureTextEntry} style={styles.input} {...inputProps} />
                <Pressable accessibilityLabel="Mostrar ou ocultar senha" hitSlop={8} onPress={onToggle}>
                    <Feather color="#718096" name={secureTextEntry ? 'eye-off' : 'eye'} size={25} strokeWidth={1.5} />
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { backgroundColor: '#4B4A4A', flex: 1 },
    keyboardView: { flex: 1 },
    screenLabel: { color: '#C4C4C4', fontSize: 14, fontWeight: '600', marginLeft: 16, marginTop: 4 },
    backdrop: { alignItems: 'center', backgroundColor: '#29364A', flex: 1, justifyContent: 'center', marginHorizontal: 16, marginTop: 11 },
    dialog: { backgroundColor: '#FFFFFF', borderRadius: 17, paddingBottom: 35, paddingHorizontal: 20, paddingTop: 31, width: '89%' },
    closeButton: { alignItems: 'center', height: 35, justifyContent: 'center', position: 'absolute', right: 10, top: 12, width: 35 },
    title: { color: '#0B1B3B', fontSize: 23, fontWeight: '800', textAlign: 'center' },
    subtitle: { color: '#667085', fontSize: 13, lineHeight: 18, marginBottom: 26, marginTop: 10, textAlign: 'center' },
    fieldGroup: { marginBottom: 20 },
    label: { color: '#0B1B3B', fontSize: 12, fontWeight: '800', marginBottom: 8 },
    inputBox: { alignItems: 'center', borderColor: '#CDD8E6', borderRadius: 10, borderWidth: 1.4, flexDirection: 'row', height: 54, paddingHorizontal: 13 },
    input: { color: '#1F2937', flex: 1, fontSize: 13, height: '100%', marginLeft: 10, padding: 0 },
    requirement: { color: '#667085', fontSize: 12, lineHeight: 15, marginLeft: 4, marginTop: -2 },
    requirementInvalid: { color: '#B42318' },
    actions: { flexDirection: 'row', gap: 14, marginTop: 22 },
    cancelButton: { alignItems: 'center', borderColor: '#CDD8E6', borderRadius: 10, borderWidth: 1.3, flex: 1, height: 51, justifyContent: 'center' },
    cancelPressed: { backgroundColor: '#F8FAFC' },
    cancelText: { color: '#46546A', fontSize: 14, fontWeight: '800' },
    saveButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 10, flex: 1.1, height: 51, justifyContent: 'center' },
    savePressed: { backgroundColor: '#0F5FCF' },
    saveText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
});
