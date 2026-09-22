import React, { useState, useRef } from 'react';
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

export default function VerificarEmail({ navigation }) {
    const [code, setCode] = useState(['', '', '', '', '', '']);
    const inputsRef = useRef([]);

    const handleChangeText = (text, index) => {
        const newCode = [...code];
        newCode[index] = text;
        setCode(newCode);

        if (text && index < 5) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e, index) => {
        if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

            <View style={styles.content}>
                <Text style={styles.title}>Verifique seu e-mail</Text>
                <Text style={styles.subtitle}>
                    Enviamos um código de 6 dígitos para{'\n'}joao@exemplo.com
                </Text>

                {/* Inputs de Código */}
                <View style={styles.otpContainer}>
                    {code.map((digit, index) => (
                        <TextInput
                            key={index}
                            ref={(ref) => (inputsRef.current[index] = ref)}
                            style={styles.otpBox}
                            keyboardType="number-pad"
                            maxLength={1}
                            value={digit}
                            onChangeText={(text) => handleChangeText(text, index)}
                            onKeyPress={(e) => handleKeyPress(e, index)}
                        />
                    ))}
                </View>

                {/* Botão Validar */}
                <TouchableOpacity
                    style={styles.primaryButton}
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('NovaSenha')}
                >
                    <Text style={styles.primaryButtonText}>Validar código</Text>
                </TouchableOpacity>

                {/* Reenviar Código */}
                <TouchableOpacity style={styles.resendContainer}>
                    <Text style={styles.resendText}>Reenviar código em 00:45</Text>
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
        lineHeight: 20,
        marginBottom: 32,
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 32,
    },
    otpBox: {
        width: 48,
        height: 56,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 10,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '700',
        color: '#0D172A',
    },
    primaryButton: {
        width: '100%',
        height: 50,
        backgroundColor: '#1363DF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    resendContainer: {
        alignItems: 'center',
    },
    resendText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1363DF',
    },
});