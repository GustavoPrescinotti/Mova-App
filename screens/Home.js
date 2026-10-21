import { Text } from '../components/AccessibleText';
// Tela inicial exibida antes do login.
import { StatusBar } from 'expo-status-bar';
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
    useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../components/AppLogo/AppLogo';

// Define a altura a partir da qual a tela usa espaçamentos menores.
const COMPACT_SCREEN_HEIGHT = 700;
// Carrega a ilustração usada no centro da tela inicial.
const onboardingIllustration = require('../assets/BannerHome.png');

// Recebe a navegação para levar a pessoa à tela de login.
export default function Home({ navigation }) {
  // Lê a altura atual da tela para adaptar o layout em aparelhos menores.
  const { height } = useWindowDimensions();
  // Informa se a versão compacta dos espaçamentos deve ser utilizada.
  const isCompactScreen = height < COMPACT_SCREEN_HEIGHT;

  return (
      <SafeAreaView style={styles.safeArea}>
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
  );
}

const styles = StyleSheet.create({
  // Fundo e tamanho base da área segura da tela.
  safeArea: {
    backgroundColor: '#F8FAFC',
    flex: 1,
  },
  // Espaçamentos principais distribuídos verticalmente.
  content: {
    alignSelf: 'center',
    flexGrow: 1,
    justifyContent: 'space-between',
    maxWidth: 520,
    paddingBottom: 26,
    paddingHorizontal: 24,
    paddingTop: 32,
    width: '100%',
  },
  // Reduz os espaçamentos quando a altura da tela é pequena.
  compactContent: {
    paddingBottom: 18,
    paddingTop: 16,
  },
  // Tamanho padrão e compacto do logo.
  logo: {
    alignSelf: 'center',
    height: 66,
    width: 174,
  },
  compactLogo: {
    height: 52,
    width: 150,
  },
  // Área que reserva espaço para a ilustração.
  illustrationBox: {
    alignItems: 'center',
    height: 290,
    justifyContent: 'center',
    marginVertical: 10,
    width: '100%',
  },
  compactIllustrationBox: {
    height: 235,
  },
  illustration: {
    height: '100%',
    width: '100%',
  },
  // Agrupa e centraliza os textos da chamada.
  copy: {
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#0B1B3B',
    fontSize: 25,
    fontWeight: '800',
    lineHeight: 31,
    marginBottom: 14,
    textAlign: 'center',
  },
  subtitle: {
    color: '#7A8494',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  // Estilo da ação principal de entrar no aplicativo.
  button: {
    alignItems: 'center',
    backgroundColor: '#146BE8',
    borderRadius: 11,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 20,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
