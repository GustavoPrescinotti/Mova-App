import React, { useRef } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

export default function CodeInput({ code, setCode }) {
    const inputsRef = useRef([]);

    const handleChangeText = (text, index) => {
        const newCode = [...code];
        newCode[index] = text;
        setCode(newCode);

        if (text && index < 5) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (event, index) => {
        if (event.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    return (
        <View style={styles.container}>
            {code.map((digit, index) => (
                <TextInput
                    key={index}
                    ref={(ref) => (inputsRef.current[index] = ref)}
                    keyboardType="number-pad"
                    maxLength={1}
                    onChangeText={(text) => handleChangeText(text, index)}
                    onKeyPress={(event) => handleKeyPress(event, index)}
                    style={styles.box}
                    value={digit}
                />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32, width: '100%' },
    box: { backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: 10, borderWidth: 1, color: '#0D172A', fontSize: 18, fontWeight: '700', height: 56, textAlign: 'center', width: 48 },
});
