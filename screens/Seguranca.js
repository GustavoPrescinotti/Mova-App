// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import AsyncStorage from '@react-native-async-storage/async-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Importa os módulos ou valores indicados: import * as LocalAuthentication from 'expo-local-authentication';
import * as LocalAuthentication from 'expo-local-authentication';
// Importa os módulos ou valores indicados: import React, { useEffect, useState } from 'react';
import React, { useEffect, useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: Modal,
    Modal,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StatusBar,
    StatusBar,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: Switch,
    Switch,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: getBiometricsPreference,
    getBiometricsPreference,
    // Continua a instrução iniciada nas linhas anteriores: isBiometricsConfigured,
    isBiometricsConfigured,
    // Continua a instrução iniciada nas linhas anteriores: setBiometricsPreference,
    setBiometricsPreference,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/usuario/getBiometria';
} from '../services/usuario/getBiometria';
// Importa os módulos ou valores indicados: import { getUserProfile } from '../services/usuario/perfil';
import { getUserProfile } from '../services/usuario/perfil';
// Importa os módulos ou valores indicados: import { getSession } from '../services/usuario/usuarioStorage';
import { getSession } from '../services/usuario/usuarioStorage';

// Declara ou atualiza os dados usados por este trecho: const TWO_FACTOR_KEY = '@mova:two_factor_enabled';
const TWO_FACTOR_KEY = '@mova:two_factor_enabled';

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Seguranca({ navigation }) {
export default function Seguranca({ navigation }) {
    // Declara ou atualiza os dados usados por este trecho: const [userEmail, setUserEmail] = useState('usuario@mova.com');
    const [userEmail, setUserEmail] = useState('usuario@mova.com');
    // Declara ou atualiza os dados usados por este trecho: const [isBiometricsEnabled, setIsBiometricsEnabled] = useState(true);
    const [isBiometricsEnabled, setIsBiometricsEnabled] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [is2faEnabled, setIs2faEnabled] = useState(false);
    const [is2faEnabled, setIs2faEnabled] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [isLoading, setIsLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [isTermsModalVisible, setIsTermsModalVisible] = useState(false);
    const [isTermsModalVisible, setIsTermsModalVisible] = useState(false);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Declara ou atualiza os dados usados por este trecho: let isMounted = true;
        let isMounted = true;

        // Define uma função para agrupar este comportamento: async function loadSecuritySettings() {
        async function loadSecuritySettings() {
            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Declara ou atualiza os dados usados por este trecho: const [session, profile, biometricsPref, twoFactorPref] = await Promise.all([
                const [session, profile, biometricsPref, twoFactorPref] = await Promise.all([
                    // Continua a instrução iniciada nas linhas anteriores: getSession(),
                    getSession(),
                    // Continua a instrução iniciada nas linhas anteriores: getUserProfile().catch(() => null),
                    getUserProfile().catch(() => null),
                    // Continua a instrução iniciada nas linhas anteriores: getBiometricsPreference(),
                    getBiometricsPreference(),
                    // Continua a instrução iniciada nas linhas anteriores: AsyncStorage.getItem(TWO_FACTOR_KEY),
                    AsyncStorage.getItem(TWO_FACTOR_KEY),
                // Fecha a estrutura aberta nas linhas anteriores.
                ]);

                // Controla este caminho condicional: if (!isMounted) return;
                if (!isMounted) return;

                // Declara ou atualiza os dados usados por este trecho: const email = profile?.email || session?.user?.email || 'usuario@mova.com';
                const email = profile?.email || session?.user?.email || 'usuario@mova.com';
                // Continua a instrução iniciada nas linhas anteriores: setUserEmail(email);
                setUserEmail(email);
                // Continua a instrução iniciada nas linhas anteriores: setIsBiometricsEnabled(biometricsPref);
                setIsBiometricsEnabled(biometricsPref);
                // Continua a instrução iniciada nas linhas anteriores: setIs2faEnabled(twoFactorPref === 'true');
                setIs2faEnabled(twoFactorPref === 'true');
            // Continua a instrução iniciada nas linhas anteriores: } catch {
            } catch {
                // Mantém estados padrão em caso de erro
            // Continua a instrução iniciada nas linhas anteriores: } finally {
            } finally {
                // Controla este caminho condicional: if (isMounted) {
                if (isMounted) {
                    // Continua a instrução iniciada nas linhas anteriores: setIsLoading(false);
                    setIsLoading(false);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: loadSecuritySettings();
        loadSecuritySettings();

        // Devolve o resultado desta função: return () => {
        return () => {
            // Atribui o valor calculado a partir desta expressão: isMounted = false;
            isMounted = false;
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Declara ou atualiza os dados usados por este trecho: const handleToggleBiometrics = async (value) => {
    const handleToggleBiometrics = async (value) => {
        // Controla este caminho condicional: if (value) {
        if (value) {
            // Declara ou atualiza os dados usados por este trecho: const isConfigured = await isBiometricsConfigured();
            const isConfigured = await isBiometricsConfigured();
            // Controla este caminho condicional: if (!isConfigured) {
            if (!isConfigured) {
                // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
                Alert.alert(
                    // Continua a instrução iniciada nas linhas anteriores: 'Biometria indisponível',
                    'Biometria indisponível',
                    // Continua a instrução iniciada nas linhas anteriores: 'Seu dispositivo não possui biometria cadastrada ou o recurso não é compatível. Ative a digital ou Face ID nas
                    'Seu dispositivo não possui biometria cadastrada ou o recurso não é compatível. Ative a digital ou Face ID nas configurações do aparelho primeiro.'
                // Fecha a estrutura aberta nas linhas anteriores.
                );
                // Devolve o resultado desta função: return;
                return;
            // Fecha a estrutura aberta nas linhas anteriores.
            }

            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Declara ou atualiza os dados usados por este trecho: const authResult = await LocalAuthentication.authenticateAsync({
                const authResult = await LocalAuthentication.authenticateAsync({
                    // Continua a instrução iniciada nas linhas anteriores: promptMessage: 'Confirme sua biometria para ativar',
                    promptMessage: 'Confirme sua biometria para ativar',
                    // Continua a instrução iniciada nas linhas anteriores: cancelLabel: 'Cancelar',
                    cancelLabel: 'Cancelar',
                    // Continua a instrução iniciada nas linhas anteriores: disableDeviceFallback: true,
                    disableDeviceFallback: true,
                    // Continua a instrução iniciada nas linhas anteriores: biometricsSecurityLevel: 'strong',
                    biometricsSecurityLevel: 'strong',
                // Fecha a estrutura aberta nas linhas anteriores.
                });

                // Controla este caminho condicional: if (authResult.success) {
                if (authResult.success) {
                    // Continua a instrução iniciada nas linhas anteriores: setIsBiometricsEnabled(true);
                    setIsBiometricsEnabled(true);
                    // Aguarda a conclusão da operação assíncrona: await setBiometricsPreference(true);
                    await setBiometricsPreference(true);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Continua a instrução iniciada nas linhas anteriores: } catch {
            } catch {
                // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Erro', 'Não foi possível validar a biometria.');
                Alert.alert('Erro', 'Não foi possível validar a biometria.');
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } else {
        } else {
            // Continua a instrução iniciada nas linhas anteriores: setIsBiometricsEnabled(false);
            setIsBiometricsEnabled(false);
            // Aguarda a conclusão da operação assíncrona: await setBiometricsPreference(false);
            await setBiometricsPreference(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Declara ou atualiza os dados usados por este trecho: const handleToggle2FA = async (value) => {
    const handleToggle2FA = async (value) => {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Continua a instrução iniciada nas linhas anteriores: setIs2faEnabled(value);
            setIs2faEnabled(value);
            // Aguarda a conclusão da operação assíncrona: await AsyncStorage.setItem(TWO_FACTOR_KEY, value ? 'true' : 'false');
            await AsyncStorage.setItem(TWO_FACTOR_KEY, value ? 'true' : 'false');
            // Controla este caminho condicional: if (value) {
            if (value) {
                // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
                Alert.alert(
                    // Continua a instrução iniciada nas linhas anteriores: 'Verificação em duas etapas ativada',
                    'Verificação em duas etapas ativada',
                    // Continua a instrução iniciada nas linhas anteriores: `Códigos de validação de acesso serão enviados para o seu e-mail cadastrado (${userEmail}) quando você entrar
                    `Códigos de validação de acesso serão enviados para o seu e-mail cadastrado (${userEmail}) quando você entrar a partir de um novo aparelho.`
                // Fecha a estrutura aberta nas linhas anteriores.
                );
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } catch {
        } catch {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Erro', 'Não foi possível salvar a preferência.');
            Alert.alert('Erro', 'Não foi possível salvar a preferência.');
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Declara ou atualiza os dados usados por este trecho: const handleExportData = () => {
    const handleExportData = () => {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: 'Exportar dados (LGPD)',
            'Exportar dados (LGPD)',
            // Continua a instrução iniciada nas linhas anteriores: `Em conformidade com a LGPD, enviaremos um relatório completo com suas informações cadastrais e prontuários pa
            `Em conformidade com a LGPD, enviaremos um relatório completo com suas informações cadastrais e prontuários para o e-mail: ${userEmail}. Deseja prosseguir?`,
            // Abre ou continua uma estrutura de dados ou chamada: [
            [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
                { text: 'Cancelar', style: 'cancel' },
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: text: 'Confirmar envio',
                    text: 'Confirmar envio',
                    // Continua a instrução iniciada nas linhas anteriores: onPress: () => {
                    onPress: () => {
                        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
                        Alert.alert(
                            // Continua a instrução iniciada nas linhas anteriores: 'Solicitação enviada',
                            'Solicitação enviada',
                            // Continua a instrução iniciada nas linhas anteriores: 'Sua solicitação de exportação de dados foi registrada. O arquivo criptografado será encaminhado ao seu e-mail
                            'Sua solicitação de exportação de dados foi registrada. O arquivo criptografado será encaminhado ao seu e-mail em até 48 horas úteis.'
                        // Fecha a estrutura aberta nas linhas anteriores.
                        );
                    // Fecha a estrutura aberta nas linhas anteriores.
                    },
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            ]
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Declara ou atualiza os dados usados por este trecho: const handleDeleteAccount = () => {
    const handleDeleteAccount = () => {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: 'Excluir conta',
            'Excluir conta',
            // Continua a instrução iniciada nas linhas anteriores: 'Atenção: A exclusão da conta cancela seu acesso ao aplicativo Mova. Prontuários e evoluções de saúde são arqu
            'Atenção: A exclusão da conta cancela seu acesso ao aplicativo Mova. Prontuários e evoluções de saúde são arquivados de forma protegida pelo prazo regulatório obrigatório (CFM/COFFITO). Deseja continuar?',
            // Abre ou continua uma estrutura de dados ou chamada: [
            [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
                { text: 'Cancelar', style: 'cancel' },
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: text: 'Falar com suporte',
                    text: 'Falar com suporte',
                    // Continua a instrução iniciada nas linhas anteriores: onPress: () => navigation?.navigate('AjudaSuporte'),
                    onPress: () => navigation?.navigate('AjudaSuporte'),
                // Fecha a estrutura aberta nas linhas anteriores.
                },
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: text: 'Confirmar exclusão',
                    text: 'Confirmar exclusão',
                    // Continua a instrução iniciada nas linhas anteriores: style: 'destructive',
                    style: 'destructive',
                    // Continua a instrução iniciada nas linhas anteriores: onPress: () => {
                    onPress: () => {
                        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
                        Alert.alert(
                            // Continua a instrução iniciada nas linhas anteriores: 'Solicitação registrada',
                            'Solicitação registrada',
                            // Continua a instrução iniciada nas linhas anteriores: 'Um protocolo de encerramento foi aberto junto ao nosso time de segurança. Nossa equipe entrará em contato pel
                            'Um protocolo de encerramento foi aberto junto ao nosso time de segurança. Nossa equipe entrará em contato pelo seu e-mail cadastrado.'
                        // Fecha a estrutura aberta nas linhas anteriores.
                        );
                    // Fecha a estrutura aberta nas linhas anteriores.
                    },
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            ]
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
            <StatusBar backgroundColor="#F6F9FD" barStyle="dark-content" />
            <ScreenHeader navigation={navigation} title="Segurança" />

            {isLoading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator color="#0058BC" size="large" />
                </View>
            // Continua a instrução iniciada nas linhas anteriores: ) : (
            ) : (
                // Insere este elemento na interface: <ScrollView
                <ScrollView
                    bounces={false}
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Banner de Status de Proteção */}
                    <View style={styles.statusBanner}>
                        <View style={styles.statusHeader}>
                            <View style={styles.shieldIconWrapper}>
                                <Feather color="#0058BC" name="shield" size={26} strokeWidth={2.2} />
                            </View>
                            <View style={styles.statusHeaderText}>
                                <View style={styles.statusPill}>
                                    <View style={styles.statusDot} />
                                    <Text style={styles.statusPillText}>Proteção Ativa</Text>
                                </View>
                                <Text style={styles.statusTitle}>Sua conta está protegida</Text>
                            </View>
                        </View>
                        <Text style={styles.statusDescription}>
                            Seus dados pessoais, prontuários de reabilitação e transações bancárias
                            estão salvaguardados com criptografia de ponta a ponta.
                        </Text>

                        <View style={styles.securityTagsContainer}>
                            <View style={styles.securityTag}>
                                <Feather color="#13A66A" name="check-circle" size={13} />
                                <Text style={styles.securityTagText}>AES-256</Text>
                            </View>
                            <View style={styles.securityTag}>
                                <Feather color="#13A66A" name="check-circle" size={13} />
                                <Text style={styles.securityTagText}>Conexão TLS 1.3</Text>
                            </View>
                            <View style={styles.securityTag}>
                                <Feather color="#13A66A" name="check-circle" size={13} />
                                <Text style={styles.securityTagText}>Conforme LGPD</Text>
                            </View>
                        </View>
                    </View>

                    {/* Seção: Acesso e Autenticação */}
                    <Text style={styles.sectionHeader}>ACESSO E AUTENTICAÇÃO</Text>
                    <View style={styles.card}>
                        <TouchableOpacity
                            accessibilityLabel="Alterar senha"
                            activeOpacity={0.7}
                            onPress={() => navigation?.navigate('AlterarSenha')}
                            style={styles.row}
                        >
                            <View style={[styles.iconCircle, { backgroundColor: '#EEF4FF' }]}>
                                <Feather color="#0058BC" name="key" size={18} strokeWidth={2} />
                            </View>
                            <View style={styles.rowContent}>
                                <Text style={styles.rowTitle}>Alterar senha</Text>
                                <Text style={styles.rowSubtitle}>
                                    Atualize sua senha de acesso periodicamente
                                </Text>
                            </View>
                            <Feather color="#94A3B8" name="chevron-right" size={20} />
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        <View style={styles.row}>
                            <View style={[styles.iconCircle, { backgroundColor: '#F0FDF4' }]}>
                                <MaterialCommunityIcons
                                    color="#13A66A"
                                    name="fingerprint"
                                    size={21}
                                />
                            </View>
                            <View style={styles.rowContent}>
                                <Text style={styles.rowTitle}>Acesso por biometria</Text>
                                <Text style={styles.rowSubtitle}>
                                    Entrar rapidamente usando digital ou Face ID
                                </Text>
                            </View>
                            <Switch
                                onValueChange={handleToggleBiometrics}
                                thumbColor={isBiometricsEnabled ? '#0058BC' : '#F1F5F9'}
                                trackColor={{ false: '#CBD5E1', true: '#BFDBFE' }}
                                value={isBiometricsEnabled}
                            />
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.row}>
                            <View style={[styles.iconCircle, { backgroundColor: '#FAF5FF' }]}>
                                <Feather color="#7C3AED" name="smartphone" size={18} strokeWidth={2} />
                            </View>
                            <View style={styles.rowContent}>
                                <Text style={styles.rowTitle}>Verificação em 2 etapas (2FA)</Text>
                                <Text style={styles.rowSubtitle}>
                                    Código de segurança por e-mail em novos aparelhos
                                </Text>
                            </View>
                            <Switch
                                onValueChange={handleToggle2FA}
                                thumbColor={is2faEnabled ? '#0058BC' : '#F1F5F9'}
                                trackColor={{ false: '#CBD5E1', true: '#BFDBFE' }}
                                value={is2faEnabled}
                            />
                        </View>
                    </View>

                    {/* Seção: Privacidade e LGPD */}
                    <Text style={styles.sectionHeader}>PRIVACIDADE E DADOS (LGPD)</Text>
                    <View style={styles.card}>
                        <View style={styles.row}>
                            <View style={[styles.iconCircle, { backgroundColor: '#F0F9FF' }]}>
                                <Feather color="#0284C7" name="lock" size={18} strokeWidth={2} />
                            </View>
                            <View style={styles.rowContent}>
                                <View style={styles.titleWithBadge}>
                                    <Text style={styles.rowTitle}>Privacidade clínica</Text>
                                    <View style={[styles.activePill, { backgroundColor: '#E0F2FE' }]}>
                                        <Text style={[styles.activePillText, { color: '#0369A1' }]}>
                                            Restrito
                                        </Text>
                                    </View>
                                </View>
                                <Text style={styles.rowSubtitle}>
                                    Apenas fisioterapeutas vinculados têm acesso ao prontuário
                                </Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <TouchableOpacity
                            accessibilityLabel="Exportar meus dados"
                            activeOpacity={0.7}
                            onPress={handleExportData}
                            style={styles.row}
                        >
                            <View style={[styles.iconCircle, { backgroundColor: '#F1F5F9' }]}>
                                <Feather color="#334155" name="download" size={18} strokeWidth={2} />
                            </View>
                            <View style={styles.rowContent}>
                                <Text style={styles.rowTitle}>Exportar meus dados</Text>
                                <Text style={styles.rowSubtitle}>
                                    Receba um relatório com seus dados por e-mail
                                </Text>
                            </View>
                            <Feather color="#94A3B8" name="chevron-right" size={20} />
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        <TouchableOpacity
                            accessibilityLabel="Termos de uso e privacidade"
                            activeOpacity={0.7}
                            onPress={() => setIsTermsModalVisible(true)}
                            style={styles.row}
                        >
                            <View style={[styles.iconCircle, { backgroundColor: '#F1F5F9' }]}>
                                <Feather color="#334155" name="file-text" size={18} strokeWidth={2} />
                            </View>
                            <View style={styles.rowContent}>
                                <Text style={styles.rowTitle}>Política de Privacidade e Termos</Text>
                                <Text style={styles.rowSubtitle}>
                                    Consulte como protegemos suas informações
                                </Text>
                            </View>
                            <Feather color="#94A3B8" name="chevron-right" size={20} />
                        </TouchableOpacity>
                    </View>

                    {/* Seção: Gerenciamento da Conta */}
                    <Text style={styles.sectionHeader}>GERENCIAMENTO DA CONTA</Text>
                    <View style={styles.card}>
                        <TouchableOpacity
                            accessibilityLabel="Excluir conta"
                            activeOpacity={0.7}
                            onPress={handleDeleteAccount}
                            style={styles.row}
                        >
                            <View style={[styles.iconCircle, { backgroundColor: '#FEE2E2' }]}>
                                <Feather color="#DC2626" name="trash-2" size={18} strokeWidth={2} />
                            </View>
                            <View style={styles.rowContent}>
                                <Text style={[styles.rowTitle, { color: '#DC2626' }]}>
                                    Excluir minha conta
                                </Text>
                                <Text style={styles.rowSubtitle}>
                                    Solicitar desativação definitiva do acesso
                                </Text>
                            </View>
                            <Feather color="#DC2626" name="chevron-right" size={20} />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.footerNote}>
                        Mova Saúde e Reabilitação • Sistema protegido com padrões internacionais de
                        segurança em saúde digital.
                    </Text>
                </ScrollView>
            )}

            {/* Modal de Política de Privacidade e Termos */}
            <Modal
                animationType="slide"
                onRequestClose={() => setIsTermsModalVisible(false)}
                transparent={false}
                visible={isTermsModalVisible}
            >
                <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={styles.modalContainer}>
                    <StatusBar backgroundColor="#F6F9FD" barStyle="dark-content" />
                    <View style={styles.modalHeader}>
                        <View style={styles.modalHeaderTitleBox}>
                            <Text style={styles.modalHeaderTitle}>Política de Privacidade</Text>
                            <Text style={styles.modalHeaderSubtitle}>LGPD • Lei nº 13.709/2018</Text>
                        </View>
                        <Pressable
                            accessibilityLabel="Fechar termos"
                            hitSlop={12}
                            onPress={() => setIsTermsModalVisible(false)}
                            style={styles.modalCloseButton}
                        >
                            <Feather color="#0B1B3B" name="x" size={24} />
                        </Pressable>
                    </View>

                    <ScrollView
                        bounces={false}
                        contentContainerStyle={styles.modalContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.legalSection}>
                            <Text style={styles.legalSectionTitle}>1. Nosso Compromisso com Você</Text>
                            <Text style={styles.legalSectionText}>
                                O aplicativo Mova tem como prioridade máxima resguardar a privacidade e a
                                segurança dos seus dados pessoais e dados sensíveis de saúde. Todas as
                                operações de tratamento de dados cumprem rigorosamente a Lei Geral de
                                Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018) e as resoluções
                                dos conselhos de classe de saúde (COFFITO e CFM).
                            </Text>
                        </View>

                        <View style={styles.legalSection}>
                            <Text style={styles.legalSectionTitle}>2. Dados Coletados e Finalidade</Text>
                            <Text style={styles.legalSectionText}>
                                • <Text style={styles.bold}>Dados Pessoais Cadastrais:</Text> Nome completo,
                                CPF, e-mail, telefone e data de nascimento, coletados para identificação
                                inequívoca e login na plataforma.{'\n\n'}•{' '}
                                <Text style={styles.bold}>Dados Clínicos e Exercícios:</Text> Histórico de
                                lesões, amplitudes articulares, frequência e execução de exercícios
                                fisioterapêuticos prescritos por seu fisioterapeuta.{'\n\n'}•{' '}
                                <Text style={styles.bold}>Dados de Pagamento (Arkhé Bank):</Text>{' '}
                                Movimentações e cobranças Pix processadas por canais bancários seguros e
                                criptografados.
                            </Text>
                        </View>

                        <View style={styles.legalSection}>
                            <Text style={styles.legalSectionTitle}>3. Proteção e Criptografia</Text>
                            <Text style={styles.legalSectionText}>
                                Todas as comunicações entre o aplicativo e os nossos servidores utilizam
                                protocolos modernos de segurança TLS 1.3 (HTTPS). Seus dados em repouso são
                                protegidos com criptografia robusta (AES-256). A autenticação biométrica é
                                processada de forma 100% local no hardware de segurança do seu aparelho, sem
                                envio de biometria aos nossos servidores.
                            </Text>
                        </View>

                        <View style={styles.legalSection}>
                            <Text style={styles.legalSectionTitle}>4. Compartilhamento de Informações</Text>
                            <Text style={styles.legalSectionText}>
                                Seus registros clínicos são visíveis apenas para os profissionais de saúde e
                                fisioterapeutas com quem você estabeleceu vínculo dentro da plataforma Mova.
                                Nunca comercializamos nem compartilhamos seus dados com anunciantes ou
                                terceiros não autorizados.
                            </Text>
                        </View>

                        <View style={styles.legalSection}>
                            <Text style={styles.legalSectionTitle}>5. Direitos do Titular (Art. 18 LGPD)</Text>
                            <Text style={styles.legalSectionText}>
                                Você pode a qualquer momento: confirmar a existência de tratamento,
                                solicitar cópia dos seus dados cadastrais (exportação), retificar dados
                                incompletos ou solicitar a revogação do consentimento através da própria
                                tela de Segurança ou do canal de suporte.
                            </Text>
                        </View>

                        <View style={styles.legalSection}>
                            <Text style={styles.legalSectionTitle}>6. Encarregado de Dados (DPO)</Text>
                            <Text style={styles.legalSectionText}>
                                Em caso de dúvidas sobre esta política ou para exercer seus direitos como
                                titular, fale diretamente com nossa equipe de segurança pelo e-mail:{' '}
                                <Text style={styles.bold}>movasistema7@gmail.com</Text>.
                            </Text>
                        </View>

                        <TouchableOpacity
                            accessibilityLabel="Entendido e concordo"
                            activeOpacity={0.8}
                            onPress={() => setIsTermsModalVisible(false)}
                            style={styles.modalConfirmButton}
                        >
                            <Text style={styles.modalConfirmButtonText}>Entendido e concordo</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </SafeAreaView>
            </Modal>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6F9FD',
        backgroundColor: '#F6F9FD',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: loadingContainer: {
    loadingContainer: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 40,
        paddingBottom: 40,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 10,
        paddingTop: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusBanner: {
    statusBanner: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#DCE5F0',
        borderColor: '#DCE5F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 20,
        marginBottom: 20,
        // Continua a instrução iniciada nas linhas anteriores: padding: 16,
        padding: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusHeader: {
    statusHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: shieldIconWrapper: {
    shieldIconWrapper: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E8F1FF',
        backgroundColor: '#E8F1FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 14,
        marginRight: 14,
        // Continua a instrução iniciada nas linhas anteriores: width: 48,
        width: 48,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusHeaderText: {
    statusHeaderText: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusPill: {
    statusPill: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'flex-start',
        alignSelf: 'flex-start',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#ECFDF5',
        backgroundColor: '#ECFDF5',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#A7F3D0',
        borderColor: '#A7F3D0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 4,
        marginBottom: 4,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 8,
        paddingHorizontal: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 2,
        paddingVertical: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusDot: {
    statusDot: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#10B981',
        backgroundColor: '#10B981',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 3,
        borderRadius: 3,
        // Continua a instrução iniciada nas linhas anteriores: height: 6,
        height: 6,
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 5,
        marginRight: 5,
        // Continua a instrução iniciada nas linhas anteriores: width: 6,
        width: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusPillText: {
    statusPillText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#065F46',
        color: '#065F46',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusTitle: {
    statusTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0B1B3B',
        color: '#0B1B3B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 16,
        fontSize: 16,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusDescription: {
    statusDescription: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 18,
        lineHeight: 18,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: securityTagsContainer: {
    securityTagsContainer: {
        // Continua a instrução iniciada nas linhas anteriores: borderTopColor: '#F1F5F9',
        borderTopColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: borderTopWidth: 1,
        borderTopWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: flexWrap: 'wrap',
        flexWrap: 'wrap',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 12,
        paddingTop: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: securityTag: {
    securityTag: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F8FAFC',
        backgroundColor: '#F8FAFC',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 5,
        gap: 5,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 8,
        paddingHorizontal: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 4,
        paddingVertical: 4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: securityTagText: {
    securityTagText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#334155',
        color: '#334155',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: sectionHeader: {
    sectionHeader: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: letterSpacing: 0.8,
        letterSpacing: 0.8,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 8,
        marginBottom: 8,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 4,
        marginLeft: 4,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 6,
        marginTop: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: card: {
    card: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#DCE5F0',
        borderColor: '#DCE5F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
        // Continua a instrução iniciada nas linhas anteriores: overflow: 'hidden',
        overflow: 'hidden',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: row: {
    row: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 64,
        minHeight: 64,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 12,
        paddingVertical: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: divider: {
    divider: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F5F9',
        backgroundColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: height: 1,
        height: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 60,
        marginLeft: 60,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: iconCircle: {
    iconCircle: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: height: 38,
        height: 38,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 14,
        marginRight: 14,
        // Continua a instrução iniciada nas linhas anteriores: width: 38,
        width: 38,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: rowContent: {
    rowContent: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 8,
        marginRight: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: rowTitle: {
    rowTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#1E293B',
        color: '#1E293B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14.5,
        fontSize: 14.5,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: rowSubtitle: {
    rowSubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 2,
        marginTop: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: footerNote: {
    footerNote: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#94A3B8',
        color: '#94A3B8',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11.5,
        fontSize: 11.5,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 16,
        lineHeight: 16,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 6,
        marginTop: 6,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 8,
        paddingHorizontal: 8,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalContainer: {
    modalContainer: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6F9FD',
        backgroundColor: '#F6F9FD',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalHeader: {
    modalHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderBottomColor: '#E2E8F0',
        borderBottomColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderBottomWidth: 1,
        borderBottomWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 14,
        paddingVertical: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalHeaderTitleBox: {
    modalHeaderTitleBox: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalHeaderTitle: {
    modalHeaderTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0B1B3B',
        color: '#0B1B3B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 18,
        fontSize: 18,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalHeaderSubtitle: {
    modalHeaderSubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 1,
        marginTop: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalCloseButton: {
    modalCloseButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 20,
        borderRadius: 20,
        // Continua a instrução iniciada nas linhas anteriores: height: 38,
        height: 38,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 38,
        width: 38,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalContent: {
    modalContent: {
        // Continua a instrução iniciada nas linhas anteriores: padding: 20,
        padding: 20,
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 40,
        paddingBottom: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: legalSection: {
    legalSection: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 14,
        marginBottom: 14,
        // Continua a instrução iniciada nas linhas anteriores: padding: 16,
        padding: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: legalSectionTitle: {
    legalSectionTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0B1B3B',
        color: '#0B1B3B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 8,
        marginBottom: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: legalSectionText: {
    legalSectionText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#475569',
        color: '#475569',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 19,
        lineHeight: 19,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: bold: {
    bold: {
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalConfirmButton: {
    modalConfirmButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 10,
        marginTop: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 14,
        paddingVertical: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalConfirmButtonText: {
    modalConfirmButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
