import { StatusBar } from 'expo-status-bar';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home({ navigation }) {
  const { height } = useWindowDimensions();
  const compact = height < 700;

  return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" backgroundColor="#F8FAFC" />
        <ScrollView
            bounces={false}
            contentContainerStyle={[styles.content, compact && styles.compactContent]}
            showsVerticalScrollIndicator={false}
        >
          <Image
              accessibilityLabel="Mova"
              resizeMode="contain"
              source={require('../assets/Logo.png')}
              style={[styles.logo, compact && styles.compactLogo]}
          />

          <View style={[styles.illustrationBox, compact && styles.compactIllustrationBox]}>
            <Image
                accessibilityLabel="Pessoa realizando exercícios de reabilitação"
                resizeMode="contain"
                source={require('../assets/BannerHome.png')}
                style={styles.illustration}
            />
          </View>

          <View style={styles.copy}>
            <Text style={styles.title}>Sua reabilitação,{`\n`}no seu ritmo.</Text>
            <Text style={styles.subtitle}>
              Acompanhe seus exercícios e sua{`\n`}evolução com segurança.
            </Text>
          </View>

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
  safeArea: {
    backgroundColor: '#F8FAFC',
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: 26,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  compactContent: {
    paddingBottom: 18,
    paddingTop: 16,
  },
  logo: {
    alignSelf: 'center',
    height: 66,
    width: 174,
  },
  compactLogo: {
    height: 52,
    width: 150,
  },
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