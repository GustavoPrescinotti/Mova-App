// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Tela inicial exibida antes do login.
// Importa os módulos ou valores indicados: import { StatusBar } from 'expo-status-bar';
import { StatusBar } from 'expo-status-bar';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: Image,
    Image,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
    // Continua a instrução iniciada nas linhas anteriores: useWindowDimensions,
    useWindowDimensions,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import AppLogo from '../components/AppLogo/AppLogo';
import AppLogo from '../components/AppLogo/AppLogo';

// Define a altura a partir da qual a tela usa espaçamentos menores.
// Declara ou atualiza os dados usados por este trecho: const COMPACT_SCREEN_HEIGHT = 700;
const COMPACT_SCREEN_HEIGHT = 700;
// Carrega a ilustração usada no centro da tela inicial.
// Declara ou atualiza os dados usados por este trecho: const onboardingIllustration = require('../assets/BannerHome.png');
const onboardingIllustration = require('../assets/BannerHome.png');

// Recebe a navegação para levar a pessoa à tela de login.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Home({ navigation }) {
export default function Home({ navigation }) {
  // Lê a altura atual da tela para adaptar o layout em aparelhos menores.
  // Declara ou atualiza os dados usados por este trecho: const { height } = useWindowDimensions();
  const { height } = useWindowDimensions();
  // Informa se a versão compacta dos espaçamentos deve ser utilizada.
  // Declara ou atualiza os dados usados por este trecho: const isCompactScreen = height < COMPACT_SCREEN_HEIGHT;
  const isCompactScreen = height < COMPACT_SCREEN_HEIGHT;

  // Devolve o resultado desta função: return (
  return (
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
        <StatusBar style="dark" />
        <ScrollView
            bounces={false}
            contentContainerStyle={[
              styles.content,
              isCompactScreen && styles.compactContent,
            ]}
            showsVerticalScrollIndicator={false}
        >
          {/* Exibe a identidade visual do aplicativo. */}
          <AppLogo style={[styles.logo, isCompactScreen && styles.compactLogo]} />

          {/* Mantém a ilustração centralizada e adapta sua altura em telas pequenas. */}
          <View
              style={[
                styles.illustrationBox,
                isCompactScreen && styles.compactIllustrationBox,
              ]}
          >
            <Image
                accessibilityLabel="Pessoa realizando exercícios de reabilitação"
                resizeMode="contain"
                source={onboardingIllustration}
                style={styles.illustration}
            />
          </View>

          {/* Apresenta a mensagem principal da tela. */}
          <View style={styles.copy}>
            <Text style={styles.title}>Sua reabilitação,{`\n`}no seu ritmo.</Text>
            <Text style={styles.subtitle}>
              Acompanhe seus exercícios e sua{`\n`}evolução com segurança.
            </Text>
          </View>

          {/* Leva a pessoa para o formulário de login. */}
          <Pressable
              accessibilityRole="button"
              onPress={() => navigation?.navigate('Login')}
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          >
            <Text style={styles.buttonText}>Login</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
  // Fecha a estrutura aberta nas linhas anteriores.
  );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
  // Fundo e tamanho base da área segura da tela.
  // Continua a instrução iniciada nas linhas anteriores: safeArea: {
  safeArea: {
    // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F8FAFC',
    backgroundColor: '#F8FAFC',
    // Continua a instrução iniciada nas linhas anteriores: flex: 1,
    flex: 1,
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Espaçamentos principais distribuídos verticalmente.
  // Continua a instrução iniciada nas linhas anteriores: content: {
  content: {
    // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'center',
    alignSelf: 'center',
    // Continua a instrução iniciada nas linhas anteriores: flexGrow: 1,
    flexGrow: 1,
    // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
    justifyContent: 'space-between',
    // Continua a instrução iniciada nas linhas anteriores: maxWidth: 520,
    maxWidth: 520,
    // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 26,
    paddingBottom: 26,
    // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 24,
    paddingHorizontal: 24,
    // Continua a instrução iniciada nas linhas anteriores: paddingTop: 32,
    paddingTop: 32,
    // Continua a instrução iniciada nas linhas anteriores: width: '100%',
    width: '100%',
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Reduz os espaçamentos quando a altura da tela é pequena.
  // Continua a instrução iniciada nas linhas anteriores: compactContent: {
  compactContent: {
    // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 18,
    paddingBottom: 18,
    // Continua a instrução iniciada nas linhas anteriores: paddingTop: 16,
    paddingTop: 16,
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Tamanho padrão e compacto do logo.
  // Continua a instrução iniciada nas linhas anteriores: logo: {
  logo: {
    // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'center',
    alignSelf: 'center',
    // Continua a instrução iniciada nas linhas anteriores: height: 66,
    height: 66,
    // Continua a instrução iniciada nas linhas anteriores: width: 174,
    width: 174,
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Continua a instrução iniciada nas linhas anteriores: compactLogo: {
  compactLogo: {
    // Continua a instrução iniciada nas linhas anteriores: height: 52,
    height: 52,
    // Continua a instrução iniciada nas linhas anteriores: width: 150,
    width: 150,
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Área que reserva espaço para a ilustração.
  // Continua a instrução iniciada nas linhas anteriores: illustrationBox: {
  illustrationBox: {
    // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
    alignItems: 'center',
    // Continua a instrução iniciada nas linhas anteriores: height: 290,
    height: 290,
    // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
    justifyContent: 'center',
    // Continua a instrução iniciada nas linhas anteriores: marginVertical: 10,
    marginVertical: 10,
    // Continua a instrução iniciada nas linhas anteriores: width: '100%',
    width: '100%',
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Continua a instrução iniciada nas linhas anteriores: compactIllustrationBox: {
  compactIllustrationBox: {
    // Continua a instrução iniciada nas linhas anteriores: height: 235,
    height: 235,
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Continua a instrução iniciada nas linhas anteriores: illustration: {
  illustration: {
    // Continua a instrução iniciada nas linhas anteriores: height: '100%',
    height: '100%',
    // Continua a instrução iniciada nas linhas anteriores: width: '100%',
    width: '100%',
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Agrupa e centraliza os textos da chamada.
  // Continua a instrução iniciada nas linhas anteriores: copy: {
  copy: {
    // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
    alignItems: 'center',
    // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
    marginBottom: 16,
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Continua a instrução iniciada nas linhas anteriores: title: {
  title: {
    // Continua a instrução iniciada nas linhas anteriores: color: '#0B1B3B',
    color: '#0B1B3B',
    // Continua a instrução iniciada nas linhas anteriores: fontSize: 25,
    fontSize: 25,
    // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
    fontWeight: '800',
    // Continua a instrução iniciada nas linhas anteriores: lineHeight: 31,
    lineHeight: 31,
    // Continua a instrução iniciada nas linhas anteriores: marginBottom: 14,
    marginBottom: 14,
    // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
    textAlign: 'center',
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Continua a instrução iniciada nas linhas anteriores: subtitle: {
  subtitle: {
    // Continua a instrução iniciada nas linhas anteriores: color: '#7A8494',
    color: '#7A8494',
    // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
    fontSize: 14,
    // Continua a instrução iniciada nas linhas anteriores: lineHeight: 20,
    lineHeight: 20,
    // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
    textAlign: 'center',
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Estilo da ação principal de entrar no aplicativo.
  // Continua a instrução iniciada nas linhas anteriores: button: {
  button: {
    // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
    alignItems: 'center',
    // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#146BE8',
    backgroundColor: '#146BE8',
    // Continua a instrução iniciada nas linhas anteriores: borderRadius: 11,
    borderRadius: 11,
    // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
    justifyContent: 'center',
    // Continua a instrução iniciada nas linhas anteriores: minHeight: 48,
    minHeight: 48,
    // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
    paddingHorizontal: 20,
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Continua a instrução iniciada nas linhas anteriores: buttonPressed: {
  buttonPressed: {
    // Continua a instrução iniciada nas linhas anteriores: opacity: 0.82,
    opacity: 0.82,
  // Fecha a estrutura aberta nas linhas anteriores.
  },
  // Continua a instrução iniciada nas linhas anteriores: buttonText: {
  buttonText: {
    // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
    color: '#FFFFFF',
    // Continua a instrução iniciada nas linhas anteriores: fontSize: 16,
    fontSize: 16,
    // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
    fontWeight: '700',
  // Fecha a estrutura aberta nas linhas anteriores.
  },
// Fecha a estrutura aberta nas linhas anteriores.
});
