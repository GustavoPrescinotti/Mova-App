// Importa os módulos ou valores indicados: import { TextInput } from '../AccessibleText';
import { TextInput } from '../AccessibleText';
// Importa o React e o hook useRef para controle imperativo de foco entre as caixas de texto.
// Importa os módulos ou valores indicados: import React, { useRef } from 'react';
import React, { useRef } from 'react';
// Importa os componentes nativos de estilização, campo de texto e container.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';

// Componente para digitação de códigos de segurança de múltiplos dígitos (ex: OTP de 6 números).
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function CodeInput({ code, setCode }) {
export default function CodeInput({ code, setCode }) {
    // Mantém um array de referências para cada uma das caixas de entrada de número.
    // Declara ou atualiza os dados usados por este trecho: const inputsRef = useRef([]);
    const inputsRef = useRef([]);

    // Trata a digitação de cada dígito e avança o foco para o próximo campo automaticamente.
    // Declara ou atualiza os dados usados por este trecho: const handleChangeText = (text, index) => {
    const handleChangeText = (text, index) => {
        // Clona o array do código atual.
        // Declara ou atualiza os dados usados por este trecho: const newCode = [...code];
        const newCode = [...code];
        // Atualiza a posição correspondente com o dígito digitado.
        // Atribui o valor calculado a partir desta expressão: newCode[index] = text;
        newCode[index] = text;
        // Atualiza o estado no componente pai.
        // Continua a instrução iniciada nas linhas anteriores: setCode(newCode);
        setCode(newCode);

        // Se um número foi inserido e não estamos no último campo, move o foco para o próximo.
        // Controla este caminho condicional: if (text && index < 5) {
        if (text && index < 5) {
            // Continua a instrução iniciada nas linhas anteriores: inputsRef.current[index + 1]?.focus();
            inputsRef.current[index + 1]?.focus();
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Trata a tecla Backspace (apagar) para retornar o foco para o campo anterior quando vazio.
    // Declara ou atualiza os dados usados por este trecho: const handleKeyPress = (event, index) => {
    const handleKeyPress = (event, index) => {
        // Se a tecla pressionada for Backspace, o campo atual estiver vazio e não for o primeiro campo.
        // Controla este caminho condicional: if (event.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
        if (event.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
            // Move o foco para o campo anterior para permitir apagar rapidamente.
            // Continua a instrução iniciada nas linhas anteriores: inputsRef.current[index - 1]?.focus();
            inputsRef.current[index - 1]?.focus();
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        // Container horizontal contendo os dígitos alinhados lado a lado.
        <View style={styles.container}>
            {/* Itera sobre os dígitos renderizando um TextInput individual para cada um. */}
            {code.map((digit, index) => (
                // Insere este elemento na interface: <TextInput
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais do conjunto de caixas de código de 6 dígitos.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 32,
        marginBottom: 32,
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: box: {
    box: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 18,
        fontSize: 18,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: height: 56,
        height: 56,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 48,
        width: 48,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
