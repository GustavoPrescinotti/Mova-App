import { TextInput } from '../AccessibleText';
// Importa o React e o hook useRef para controle imperativo de foco entre as caixas de texto.
import React, { useRef } from 'react';
// Importa os componentes nativos de estilização, campo de texto e container.
import {
    StyleSheet,
    View,
} from 'react-native';

// Componente para digitação de códigos de segurança de múltiplos dígitos (ex: OTP de 6 números).
export default function CodeInput({ code, setCode }) {
    // Mantém um array de referências para cada uma das caixas de entrada de número.
    const inputsRef = useRef([]);

    // Trata a digitação de cada dígito e avança o foco para o próximo campo automaticamente.
    const handleChangeText = (text, index) => {
        // Clona o array do código atual.
        const newCode = [...code];
        // Atualiza a posição correspondente com o dígito digitado.
        newCode[index] = text;
        // Atualiza o estado no componente pai.
        setCode(newCode);

        // Se um número foi inserido e não estamos no último campo, move o foco para o próximo.
        if (text && index < 5) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    // Trata a tecla Backspace (apagar) para retornar o foco para o campo anterior quando vazio.
    const handleKeyPress = (event, index) => {
        // Se a tecla pressionada for Backspace, o campo atual estiver vazio e não for o primeiro campo.
        if (event.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
            // Move o foco para o campo anterior para permitir apagar rapidamente.
            inputsRef.current[index - 1]?.focus();
        }
    };

    return (
        // Container horizontal contendo os dígitos alinhados lado a lado.
        <View style={styles.container}>
            {/* Itera sobre os dígitos renderizando um TextInput individual para cada um. */}
            {code.map((digit, index) => (
                <TextInput
                    key={index}
                    // Armazena a referência deste campo específico no array de referências.
                    ref={(ref) => { inputsRef.current[index] = ref; }}
                    // Exibe o teclado numérico otimizado no aparelho celular.
                    keyboardType="number-pad"
                    // Permite no máximo 1 caractere por caixa.
                    maxLength={1}
                    // Dispara a troca de texto ao digitar.
                    onChangeText={(text) => handleChangeText(text, index)}
                    // Monitora eventos físicos do teclado (ex: tecla apagar).
                    onKeyPress={(event) => handleKeyPress(event, index)}
                    style={styles.box}
                    value={digit}
                />
            ))}
        </View>
    );
}

// Estilos visuais do conjunto de caixas de código de 6 dígitos.
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 32,
        width: '100%',
    },
    box: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 10,
        borderWidth: 1,
        color: '#0D172A',
        fontSize: 18,
        fontWeight: '700',
        height: 56,
        textAlign: 'center',
        width: 48,
    },
});
