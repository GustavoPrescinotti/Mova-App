import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    Image,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Platform,
} from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

            {/* Header / Logo Mova */}
            <View style={styles.headerContainer}>
                <View style={styles.logoWrapper}>
                    <View style={styles.logoIcon}>
                        <Text style={styles.logoM}>M</Text>
                    </View>
                    <Text style={styles.logoText}>Mova</Text>
                </View>
            </View>

            {/* Ilustração Central */}
            <View style={styles.illustrationContainer}>
                <Image
                    source={{
                        uri: 'https://img.freepik.com/free-vector/treadmill-concept-illustration_114360-1412.jpg',
                    }}
                    style={styles.illustration}
                    resizeMode="contain"
                />
            </View>

            {/* Seção do Texto */}
            <View style={styles.textContainer}>
                <Text style={styles.title}>
                    Sua reabilitação,{'\n'}no seu ritmo.
                </Text>
                <Text style={styles.subtitle}>
                    Acompanhe seus exercícios e sua{'\n'}evolução com segurança.
                </Text>
            </View>

            {/* Botão de Ação */}
            <View style={styles.buttonContainer}>
                {/* Botão de Login */}
                <TouchableOpacity
                    style={styles.primaryButton}
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('Login')}
                >
                    <Text style={styles.primaryButtonText}>Login</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        alignItems: 'center',
        justify: 'space-between',
        paddingHorizontal: 24,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 10,
        paddingBottom: 24,
    },
    headerContainer: {
        width: '100%',
        alignItems: 'center',
        marginTop: 10,
    },
    logoWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoIcon: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: '#00D1B2',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 6,
    },
    logoM: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 20,
    },
    logoText: {
        fontSize: 28,
        fontWeight: '800',
        color: '#0D172A',
        letterSpacing: -0.5,
    },
    illustrationContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        maxHeight: 320,
        marginVertical: 10,
    },
    illustration: {
        width: '100%',
        height: '100%',
    },
    textContainer: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0D172A',
        textAlign: 'center',
        lineHeight: 32,
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 14,
        color: '#8E98A8',
        textAlign: 'center',
        lineHeight: 20,
    },
    buttonContainer: {
        width: '100%',
    },
    primaryButton: {
        width: '100%',
        height: 52,
        backgroundColor: '#1363DF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#1363DF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 3,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});