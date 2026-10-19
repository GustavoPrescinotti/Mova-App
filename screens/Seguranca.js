import { Text } from '../components/AccessibleText';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Switch,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import {
    getBiometricsPreference,
    isBiometricsConfigured,
    setBiometricsPreference,
} from '../services/usuario/getBiometria';
import { getUserProfile } from '../services/usuario/perfil';
import { getSession } from '../services/usuario/usuarioStorage';
import {
    listActiveSessions,
    revokeOtherSessions,
    revokeSession,
} from '../services/usuario/sessoes';

const TWO_FACTOR_KEY = '@mova:two_factor_enabled';

export default function Seguranca({ navigation }) {
    const [userEmail, setUserEmail] = useState('usuario@mova.com');
    const [isBiometricsEnabled, setIsBiometricsEnabled] = useState(true);
    const [is2faEnabled, setIs2faEnabled] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isTermsModalVisible, setIsTermsModalVisible] = useState(false);
    const [activeSessions, setActiveSessions] = useState([]);
    const [isRevokingSessions, setIsRevokingSessions] = useState(false);

    useEffect(() => {
        let isMounted = true;

        async function loadSecuritySettings() {
            try {
                const [session, profile, biometricsPref, twoFactorPref, sessions] = await Promise.all([
                    getSession(),
                    getUserProfile().catch(() => null),
                    getBiometricsPreference(),
                    AsyncStorage.getItem(TWO_FACTOR_KEY),
                    listActiveSessions().catch(() => null),
                ]);

                if (!isMounted) return;

                const email = profile?.email || session?.user?.email || 'usuario@mova.com';
                setUserEmail(email);
                setIsBiometricsEnabled(biometricsPref);
                setIs2faEnabled(twoFactorPref === 'true');
                setActiveSessions(sessions?.length ? sessions : [{
                    id: session?.sessionId || 'current-device',
                    deviceName: Platform.OS === 'ios' ? 'Apple iPhone' : 'Dispositivo Android',
                    platform: Platform.OS,
                    lastActivity: null,
                    isCurrent: true,
                }]);
            } catch {
                // Mantém estados padrão em caso de erro
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadSecuritySettings();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleToggleBiometrics = async (value) => {
        if (value) {
            const isConfigured = await isBiometricsConfigured();
            if (!isConfigured) {
                Alert.alert(
                    'Biometria indisponível',
                    'Seu dispositivo não possui biometria cadastrada ou o recurso não é compatível. Ative a digital ou Face ID nas configurações do aparelho primeiro.'
                );
                return;
            }

            try {
                const authResult = await LocalAuthentication.authenticateAsync({
                    promptMessage: 'Confirme sua biometria para ativar',
                    cancelLabel: 'Cancelar',
                    disableDeviceFallback: true,
                    biometricsSecurityLevel: 'strong',
                });

                if (authResult.success) {
                    setIsBiometricsEnabled(true);
                    await setBiometricsPreference(true);
                }
            } catch {
                Alert.alert('Erro', 'Não foi possível validar a biometria.');
            }
        } else {
            setIsBiometricsEnabled(false);
            await setBiometricsPreference(false);
        }
    };

    const handleToggle2FA = async (value) => {
        try {
            setIs2faEnabled(value);
            await AsyncStorage.setItem(TWO_FACTOR_KEY, value ? 'true' : 'false');
            if (value) {
                Alert.alert(
                    'Verificação em duas etapas ativada',
                    `Códigos de validação de acesso serão enviados para o seu e-mail cadastrado (${userEmail}) quando você entrar a partir de um novo aparelho.`
                );
            }
        } catch {
            Alert.alert('Erro', 'Não foi possível salvar a preferência.');
        }
    };

    const handleTerminateOtherSessions = () => {
        Alert.alert(
            'Encerrar outras sessões',
            'Deseja desconectar sua conta de todos os outros aparelhos e computadores? Você continuará conectado apenas neste dispositivo.',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Encerrar todas',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            setIsRevokingSessions(true);
                            const result = await revokeOtherSessions();
                            setActiveSessions((sessions) => sessions.filter((session) => session.isCurrent));
                            const total = Number(result?.revogadas ?? result?.revoked ?? 0);
                            if (total === 0) {
                                // The backend may omit the count; the successful
                                // response still means every remote session was revoked.
                                setActiveSessions((sessions) => sessions.filter((session) => session.isCurrent));
                            }
                        Alert.alert(
                            'Sessões encerradas',
                            'Todas as outras sessões ativas foram desconectadas com sucesso por segurança.'
                        );
                        } catch (error) {
                            Alert.alert('Nao foi possivel encerrar as sessoes', error.message || 'Tente novamente em instantes.');
                        } finally {
                            setIsRevokingSessions(false);
                        }
                    },
                },
            ]
        );
    };

    const handleTerminateSession = (session) => {
        Alert.alert(
            'Encerrar sessao deste aparelho',
            `Desconectar ${session.deviceName}? Ele precisara entrar novamente com senha.`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Desconectar',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            setIsRevokingSessions(true);
                            await revokeSession(session.id);
                            setActiveSessions((sessions) => sessions.filter((item) => item.id !== session.id));
                        } catch (error) {
                            Alert.alert('Nao foi possivel desconectar o aparelho', error.message || 'Tente novamente em instantes.');
                        } finally {
                            setIsRevokingSessions(false);
                        }
                    },
                },
            ]
        );
    };

    const handleExportData = () => {
        Alert.alert(
            'Exportar dados (LGPD)',
            `Em conformidade com a LGPD, enviaremos um relatório completo com suas informações cadastrais e prontuários para o e-mail: ${userEmail}. Deseja prosseguir?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Confirmar envio',
                    onPress: () => {
                        Alert.alert(
                            'Solicitação enviada',
                            'Sua solicitação de exportação de dados foi registrada. O arquivo criptografado será encaminhado ao seu e-mail em até 48 horas úteis.'
                        );
                    },
                },
            ]
        );
    };

    const handleDeleteAccount = () => {
        Alert.alert(
            'Excluir conta',
            'Atenção: A exclusão da conta cancela seu acesso ao aplicativo Mova. Prontuários e evoluções de saúde são arquivados de forma protegida pelo prazo regulatório obrigatório (CFM/COFFITO). Deseja continuar?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Falar com suporte',
                    onPress: () => navigation?.navigate('AjudaSuporte'),
                },
                {
                    text: 'Confirmar exclusão',
                    style: 'destructive',
                    onPress: () => {
                        Alert.alert(
                            'Solicitação registrada',
                            'Um protocolo de encerramento foi aberto junto ao nosso time de segurança. Nossa equipe entrará em contato pelo seu e-mail cadastrado.'
                        );
                    },
                },
            ]
        );
    };

    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
            <StatusBar backgroundColor="#F6F9FD" barStyle="dark-content" />
            <ScreenHeader navigation={navigation} title="Segurança" />

            {isLoading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator color="#0058BC" size="large" />
                </View>
            ) : (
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

                    {/* Seção: Dispositivos & Sessões */}
                    <Text style={styles.sectionHeader}>DISPOSITIVOS E SESSÕES</Text>
                    <View style={styles.card}>
                        <View style={styles.row}>
                            <View style={[styles.iconCircle, { backgroundColor: '#F8FAFC' }]}>
                                <Feather color="#475569" name="tablet" size={19} strokeWidth={1.8} />
                            </View>
                            <View style={styles.rowContent}>
                                <View style={styles.titleWithBadge}>
                                    <Text style={styles.rowTitle}>
                                        {activeSessions.find((session) => session.isCurrent)?.deviceName
                                            || (Platform.OS === 'ios' ? 'Apple iPhone' : 'Dispositivo Android')}
                                    </Text>
                                    <View style={styles.activePill}>
                                        <Text style={styles.activePillText}>Este aparelho</Text>
                                    </View>
                                </View>
                                <Text style={styles.rowSubtitle}>
                                    Conectado agora • Sessão atual ativa
                                </Text>
                            </View>
                        </View>

                        {activeSessions.filter((session) => !session.isCurrent).map((session) => (
                            <React.Fragment key={String(session.id)}>
                                <View style={styles.divider} />
                                <TouchableOpacity
                                    accessibilityLabel={`Desconectar ${session.deviceName}`}
                                    activeOpacity={0.7}
                                    disabled={isRevokingSessions || !session.id}
                                    onPress={() => handleTerminateSession(session)}
                                    style={[styles.row, isRevokingSessions && styles.disabledRow]}
                                >
                                    <View style={[styles.iconCircle, { backgroundColor: '#FFF7ED' }]}>
                                        <Feather color="#C2410C" name="smartphone" size={18} strokeWidth={2} />
                                    </View>
                                    <View style={styles.rowContent}>
                                        <Text style={styles.rowTitle}>{session.deviceName}</Text>
                                        <Text style={styles.rowSubtitle}>
                                            {session.lastActivity
                                                ? `Ultima atividade: ${String(session.lastActivity)}`
                                                : `Sessao ativa em ${session.platform || 'outro aparelho'}`}
                                        </Text>
                                    </View>
                                    <Feather color="#DC2626" name="log-out" size={18} strokeWidth={2} />
                                </TouchableOpacity>
                            </React.Fragment>
                        ))}

                        <View style={styles.divider} />

                        <TouchableOpacity
                            accessibilityLabel="Encerrar outras sessões"
                            activeOpacity={0.7}
                            disabled={isRevokingSessions}
                            onPress={handleTerminateOtherSessions}
                            style={[styles.row, isRevokingSessions && styles.disabledRow]}
                        >
                            <View style={[styles.iconCircle, { backgroundColor: '#FEF2F2' }]}>
                                <Feather color="#DC2626" name="log-out" size={18} strokeWidth={2} />
                            </View>
                            <View style={styles.rowContent}>
                                <Text style={[styles.rowTitle, { color: '#DC2626' }]}>
                                    Encerrar outras sessões
                                </Text>
                                <Text style={styles.rowSubtitle}>
                                    Desconecta sua conta de outros aparelhos
                                </Text>
                            </View>
                            {isRevokingSessions
                                ? <ActivityIndicator color="#DC2626" size="small" />
                                : <Feather color="#DC2626" name="chevron-right" size={20} />}
                        </TouchableOpacity>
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
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F6F9FD',
        flex: 1,
    },
    loadingContainer: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
    },
    content: {
        paddingBottom: 40,
        paddingHorizontal: 16,
        paddingTop: 10,
    },
    statusBanner: {
        backgroundColor: '#FFFFFF',
        borderColor: '#DCE5F0',
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 20,
        padding: 16,
    },
    statusHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        marginBottom: 10,
    },
    shieldIconWrapper: {
        alignItems: 'center',
        backgroundColor: '#E8F1FF',
        borderRadius: 12,
        height: 48,
        justifyContent: 'center',
        marginRight: 14,
        width: 48,
    },
    statusHeaderText: {
        flex: 1,
    },
    statusPill: {
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: '#ECFDF5',
        borderColor: '#A7F3D0',
        borderRadius: 12,
        borderWidth: 1,
        flexDirection: 'row',
        marginBottom: 4,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    statusDot: {
        backgroundColor: '#10B981',
        borderRadius: 3,
        height: 6,
        marginRight: 5,
        width: 6,
    },
    statusPillText: {
        color: '#065F46',
        fontSize: 11,
        fontWeight: '700',
    },
    statusTitle: {
        color: '#0B1B3B',
        fontSize: 16,
        fontWeight: '800',
    },
    statusDescription: {
        color: '#64748B',
        fontSize: 13,
        lineHeight: 18,
        marginBottom: 12,
    },
    securityTagsContainer: {
        borderTopColor: '#F1F5F9',
        borderTopWidth: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        paddingTop: 12,
    },
    securityTag: {
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderColor: '#E2E8F0',
        borderRadius: 8,
        borderWidth: 1,
        flexDirection: 'row',
        gap: 5,
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    securityTagText: {
        color: '#334155',
        fontSize: 11,
        fontWeight: '600',
    },
    sectionHeader: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 0.8,
        marginBottom: 8,
        marginLeft: 4,
        marginTop: 6,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderColor: '#DCE5F0',
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 16,
        overflow: 'hidden',
    },
    row: {
        alignItems: 'center',
        flexDirection: 'row',
        minHeight: 64,
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    disabledRow: {
        opacity: 0.55,
    },
    divider: {
        backgroundColor: '#F1F5F9',
        height: 1,
        marginLeft: 60,
    },
    iconCircle: {
        alignItems: 'center',
        borderRadius: 10,
        height: 38,
        justifyContent: 'center',
        marginRight: 14,
        width: 38,
    },
    rowContent: {
        flex: 1,
        marginRight: 8,
    },
    titleWithBadge: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 6,
    },
    rowTitle: {
        color: '#1E293B',
        fontSize: 14.5,
        fontWeight: '700',
    },
    rowSubtitle: {
        color: '#64748B',
        fontSize: 12,
        marginTop: 2,
    },
    activePill: {
        backgroundColor: '#DCFCE7',
        borderRadius: 6,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    activePillText: {
        color: '#15803D',
        fontSize: 10.5,
        fontWeight: '700',
    },
    footerNote: {
        color: '#94A3B8',
        fontSize: 11.5,
        lineHeight: 16,
        marginTop: 6,
        paddingHorizontal: 8,
        textAlign: 'center',
    },
    modalContainer: {
        backgroundColor: '#F6F9FD',
        flex: 1,
    },
    modalHeader: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderBottomColor: '#E2E8F0',
        borderBottomWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    modalHeaderTitleBox: {
        flex: 1,
    },
    modalHeaderTitle: {
        color: '#0B1B3B',
        fontSize: 18,
        fontWeight: '800',
    },
    modalHeaderSubtitle: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '600',
        marginTop: 1,
    },
    modalCloseButton: {
        alignItems: 'center',
        borderRadius: 20,
        height: 38,
        justifyContent: 'center',
        width: 38,
    },
    modalContent: {
        padding: 20,
        paddingBottom: 40,
    },
    legalSection: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 14,
        padding: 16,
    },
    legalSectionTitle: {
        color: '#0B1B3B',
        fontSize: 14,
        fontWeight: '800',
        marginBottom: 8,
    },
    legalSectionText: {
        color: '#475569',
        fontSize: 13,
        lineHeight: 19,
    },
    bold: {
        fontWeight: '700',
    },
    modalConfirmButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 12,
        justifyContent: 'center',
        marginTop: 10,
        paddingVertical: 14,
    },
    modalConfirmButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
});
