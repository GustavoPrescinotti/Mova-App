// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Tela final do fluxo de recuperação: cria e confirma uma nova senha.
// Importa os módulos ou valores indicados: import React, { useState } from 'react';
import React, { useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
    // Continua a instrução iniciada nas linhas anteriores: SafeAreaView,
    SafeAreaView,
    // Continua a instrução iniciada nas linhas anteriores: StatusBar,
    StatusBar,
    // Continua a instrução iniciada nas linhas anteriores: Platform,
    Platform,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import { resetPassword } from '../services/usuario/redefinirSenha';
import { resetPassword } from '../services/usuario/redefinirSenha';

// Recebe e-mail e código validados para concluir a redefinição.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function NovaSenha({ navigation, route }) {
export default function NovaSenha({ navigation, route }) {
    // Guarda os valores digitados e controla visibilidade/carregamento.
    // Declara ou atualiza os dados usados por este trecho: const [novaSenha, setNovaSenha] = useState('');
    const [novaSenha, setNovaSenha] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [confirmarSenha, setConfirmarSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [mostrarNova, setMostrarNova] = useState(false);
    const [mostrarNova, setMostrarNova] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
    const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [carregando, setCarregando] = useState(false);
    const [carregando, setCarregando] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const email = route?.params?.email || '';
    const email = route?.params?.email || '';
    // Declara ou atualiza os dados usados por este trecho: const codigo = route?.params?.codigo || '';
    const codigo = route?.params?.codigo || '';

    // Declara ou atualiza os dados usados por este trecho: const tem8Caracteres = novaSenha.length >= 8;
    const tem8Caracteres = novaSenha.length >= 8;
    // Declara ou atualiza os dados usados por este trecho: const temMaiuscula = /[A-Z]/.test(novaSenha);
    const temMaiuscula = /[A-Z]/.test(novaSenha);
    // Declara ou atualiza os dados usados por este trecho: const temMinuscula = /[a-z]/.test(novaSenha);
    const temMinuscula = /[a-z]/.test(novaSenha);
    // Declara ou atualiza os dados usados por este trecho: const temNumero = /[0-9]/.test(novaSenha);
    const temNumero = /[0-9]/.test(novaSenha);
    // Declara ou atualiza os dados usados por este trecho: const temSimbolo = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(novaSenha);
    const temSimbolo = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(novaSenha);
    // Declara ou atualiza os dados usados por este trecho: const senhasIguais = novaSenha.length > 0 && novaSenha === confirmarSenha;
    const senhasIguais = novaSenha.length > 0 && novaSenha === confirmarSenha;
    // Declara ou atualiza os dados usados por este trecho: const senhaValida = tem8Caracteres
    const senhaValida = tem8Caracteres
        // Continua a instrução iniciada nas linhas anteriores: && temMaiuscula
        && temMaiuscula
        // Continua a instrução iniciada nas linhas anteriores: && temMinuscula
        && temMinuscula
        // Continua a instrução iniciada nas linhas anteriores: && temNumero
        && temNumero
        // Continua a instrução iniciada nas linhas anteriores: && temSimbolo
        && temSimbolo
        // Continua a instrução iniciada nas linhas anteriores: && senhasIguais;
        && senhasIguais;

    // Envia a nova senha para a API depois de validar os requisitos.
    // Declara ou atualiza os dados usados por este trecho: const handleResetPassword = async () => {
    const handleResetPassword = async () => {
        // Controla este caminho condicional: if (!senhaValida) {
        if (!senhaValida) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Senha inválida', 'Confira todos os requisitos e a confirmação da senha.');
            Alert.alert('Senha inválida', 'Confira todos os requisitos e a confirmação da senha.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(true);
            setCarregando(true);
            // Aguarda a conclusão da operação assíncrona: await resetPassword(email, codigo, novaSenha, confirmarSenha);
            await resetPassword(email, codigo, novaSenha, confirmarSenha);
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Senha alterada', 'Sua senha foi redefinida com sucesso.', [
            Alert.alert('Senha alterada', 'Sua senha foi redefinida com sucesso.', [
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: text: 'Entrar',
                    text: 'Entrar',
                    // Continua a instrução iniciada nas linhas anteriores: onPress: () => navigation.reset({ index: 0, routes: [{ name: 'Login' }] }),
                    onPress: () => navigation.reset({ index: 0, routes: [{ name: 'Login' }] }),
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            ]);
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível alterar a senha', error.message);
            Alert.alert('Não foi possível alterar a senha', error.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(false);
            setCarregando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

            <View style={styles.content}>
                <Text style={styles.title}>Crie uma nova senha</Text>
                <Text style={styles.subtitle}>Use pelo menos 8 caracteres.</Text>

                {/* Nova Senha */}
                <Text style={styles.label}>Nova senha</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Digite sua nova senha"
                        placeholderTextColor="#94A3B8"
                        secureTextEntry={!mostrarNova}
                        value={novaSenha}
                        onChangeText={setNovaSenha}
                    />
                    <TouchableOpacity onPress={() => setMostrarNova(!mostrarNova)}>
                        <Text style={styles.toggleText}>{mostrarNova ? 'Ocultar' : 'Mostrar'}</Text>
                    </TouchableOpacity>
                </View>

                {/* Confirmar Nova Senha */}
                <Text style={styles.label}>Confirmar nova senha</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Confirme sua nova senha"
                        placeholderTextColor="#94A3B8"
                        secureTextEntry={!mostrarConfirmar}
                        value={confirmarSenha}
                        onChangeText={setConfirmarSenha}
                    />
                    <TouchableOpacity onPress={() => setMostrarConfirmar(!mostrarConfirmar)}>
                        <Text style={styles.toggleText}>{mostrarConfirmar ? 'Ocultar' : 'Mostrar'}</Text>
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
                        <View style={[styles.circle, temMinuscula && styles.circleActive]} />
                        <Text style={styles.requirementText}>Uma letra minúscula</Text>
                    </View>

                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, temNumero && styles.circleActive]} />
                        <Text style={styles.requirementText}>Um número</Text>
                    </View>

                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, temSimbolo && styles.circleActive]} />
                        <Text style={styles.requirementText}>Um símbolo especial</Text>
                    </View>

                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, senhasIguais && styles.circleActive]} />
                        <Text style={styles.requirementText}>As senhas são iguais</Text>
                    </View>
                </View>

                {/* Botão Salvar */}
                <TouchableOpacity
                    style={[styles.primaryButton, carregando && styles.disabledButton]}
                    activeOpacity={0.8}
                    disabled={carregando}
                    onPress={handleResetPassword}
                >
                    {carregando ? (
                        // Insere este elemento na interface: <ActivityIndicator color="#FFFFFF" />
                        <ActivityIndicator color="#FFFFFF" />
                    // Continua a instrução iniciada nas linhas anteriores: ) : (
                    ) : (
                        <Text style={styles.primaryButtonText}>Salvar nova senha</Text>
                    )}
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Define o fundo e a ocupação total da tela.
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F8FAFC',
        backgroundColor: '#F8FAFC',
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 24,
        paddingHorizontal: 24,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 40,
        marginTop: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: title: {
    title: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 24,
        fontSize: 24,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 8,
        marginBottom: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: subtitle: {
    subtitle: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 28,
        marginBottom: 28,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: label: {
    label: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 6,
        marginBottom: 6,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 8,
        marginTop: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cria o visual dos campos de senha.
    // Continua a instrução iniciada nas linhas anteriores: inputContainer: {
    inputContainer: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: height: 50,
        height: 50,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: input: {
    input: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: toggleText: {
    toggleText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#1363DF',
        color: '#1363DF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 8,
        marginLeft: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: requirementsContainer: {
    requirementsContainer: {
        // Continua a instrução iniciada nas linhas anteriores: marginVertical: 16,
        marginVertical: 16,
        // Continua a instrução iniciada nas linhas anteriores: gap: 10,
        gap: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: requirementRow: {
    requirementRow: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: circle: {
    circle: {
        // Continua a instrução iniciada nas linhas anteriores: width: 16,
        width: 16,
        // Continua a instrução iniciada nas linhas anteriores: height: 16,
        height: 16,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1.5,
        borderWidth: 1.5,
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD5E1',
        borderColor: '#CBD5E1',
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 10,
        marginRight: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: circleActive: {
    circleActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1363DF',
        backgroundColor: '#1363DF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#1363DF',
        borderColor: '#1363DF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: requirementText: {
    requirementText: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo do botão que confirma a redefinição.
    // Continua a instrução iniciada nas linhas anteriores: primaryButton: {
    primaryButton: {
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
        // Continua a instrução iniciada nas linhas anteriores: height: 50,
        height: 50,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1363DF',
        backgroundColor: '#1363DF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 24,
        marginTop: 24,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: primaryButtonText: {
    primaryButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: disabledButton: {
    disabledButton: {
        // Continua a instrução iniciada nas linhas anteriores: opacity: 0.7,
        opacity: 0.7,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
    // Recupera os dados enviados pelas telas anteriores do fluxo.
    // Cada constante verifica um requisito da senha.
    // Só é verdadeira quando todos os requisitos e a confirmação são atendidos.
            // Mostra uma confirmação e retorna ao login após sucesso.
                {/* Campo da nova senha com ação para mostrar ou ocultar o conteúdo. */}
                {/* Campo de confirmação para evitar erro de digitação. */}
                {/* Lista visualmente todos os requisitos da senha. */}
                {/* Envia a nova senha e exibe carregamento durante a chamada. */}
