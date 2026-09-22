import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Platform,
} from 'react-native';

export default function NovaSenha({ navigation }) {
    const [novaSenha, setNovaSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [mostrarNova, setMostrarNova] = useState(false);
    const [mostrarConfirmar, setMostrarConfirmar] = useState(false);

    const tem8Caracteres = novaSenha.length >= 8;
    const temMaiuscula = /[A-Z]/.test(novaSenha);
    const temNumero = /[0-9]/.test(novaSenha);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

            <View style={styles.content}>
                <Text style={styles.title}>Crie uma nova senha</Text>
                <Text style={styles.subtitle}>Use pelo menos 8 caracteres.</Text>

                {/* Nova Senha */}
                <Text style={styles.label}>Nova senha</Text>
                <View style={styles.inputContainer}>
                    <Feather name="lock" size={18} color="#94A3B8" style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Digite sua nova senha"
                        placeholderTextColor="#94A3B8"
                        secureTextEntry={!mostrarNova}
                        value={novaSenha}
                        onChangeText={setNovaSenha}
                    />
                    <TouchableOpacity onPress={() => setMostrarNova(!mostrarNova)}>
                        <Feather
                            name={mostrarNova ? 'eye' : 'eye-off'}
                            size={18}
                            color="#94A3B8"
                        />
                    </TouchableOpacity>
                </View>

                {/* Confirmar Nova Senha */}
                <Text style={styles.label}>Confirmar nova senha</Text>
                <View style={styles.inputContainer}>
                    <Feather name="lock" size={18} color="#94A3B8" style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Confirme sua nova senha"
                        placeholderTextColor="#94A3B8"
                        secureTextEntry={!mostrarConfirmar}
                        value={confirmarSenha}
                        onChangeText={setConfirmarSenha}
                    />
                    <TouchableOpacity onPress={() => setMostrarConfirmar(!mostrarConfirmar)}>
                        <Feather
                            name={mostrarConfirmar ? 'eye' : 'eye-off'}
                            size={18}
                            color="#94A3B8"
                        />
                    </TouchableOpacity>
                </View>

                {/* Requisitos de Validação */}
                <View style={styles.requirementsContainer}>
                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, tem8Caracteres && styles.circleActive]} />
                        <Text style={styles.requirementText}>8 caracteres</Text>
                    </View>

                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, temMaiuscula && styles.circleActive]} />
                        <Text style={styles.requirementText}>Uma letra maiúscula</Text>
                    </View>

                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, temNumero && styles.circleActive]} />
                        <Text style={styles.requirementText}>Um número</Text>
                    </View>
                </View>

                {/* Botão Salvar */}
                <TouchableOpacity
                    style={styles.primaryButton}
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('Login')}
                >
                    <Text style={styles.primaryButtonText}>Salvar nova senha</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    content: {
        paddingHorizontal: 24,
        marginTop: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0D172A',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 28,
    },
    label: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0D172A',
        marginBottom: 6,
        marginTop: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        height: 50,
        paddingHorizontal: 14,
        marginBottom: 12,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: '#0D172A',
    },
    requirementsContainer: {
        marginVertical: 16,
        gap: 10,
    },
    requirementRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    circle: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 1.5,
        borderColor: '#CBD5E1',
        marginRight: 10,
    },
    circleActive: {
        backgroundColor: '#1363DF',
        borderColor: '#1363DF',
    },
    requirementText: {
        fontSize: 13,
        color: '#64748B',
    },
    primaryButton: {
        width: '100%',
        height: 50,
        backgroundColor: '#1363DF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
});