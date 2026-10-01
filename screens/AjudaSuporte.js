import { Feather } from '@expo/vector-icons';
import React from 'react';
import {
    Alert,
    Linking,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';

const FAQS = [
    {
        question: 'Como realizar meus exercícios?',
        answer: 'Acesse a aba Exercícios, escolha a atividade indicada e siga as orientações em vídeo do seu plano.',
    },
    {
        question: 'Como alterar minha senha?',
        answer: 'Em Meu perfil, abra Dados pessoais e toque em Alterar senha.',
    },
    {
        question: 'Como falar com meu fisioterapeuta?',
        answer: 'Use o chat com o suporte para solicitar contato com o seu fisioterapeuta.',
    },
    {
        question: 'Problemas com câmera ou movimento',
        answer: 'Confira a permissão da câmera nas configurações do aparelho e tente reiniciar o aplicativo.',
    },
];

export default function AjudaSuporte({ navigation }) {
    const openEmail = async () => {
        const emailUrl = 'mailto:suporte@mova.com?subject=Suporte%20Mova';

        try {
            const canOpen = await Linking.canOpenURL(emailUrl);

            if (!canOpen) {
                Alert.alert('E-mail indisponível', 'Não foi possível abrir um aplicativo de e-mail neste dispositivo.');
                return;
            }

            await Linking.openURL(emailUrl);
        } catch {
            Alert.alert('E-mail indisponível', 'Não foi possível abrir um aplicativo de e-mail neste dispositivo.');
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />
            <ScreenHeader navigation={navigation} title="Ajuda e suporte" />

            <ScrollView bounces={false} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Como podemos ajudar?</Text>
                <Text style={styles.subtitle}>Encontre respostas ou fale com nossa equipe.</Text>

                <Text style={styles.sectionTitle}>Perguntas frequentes</Text>
                <View style={styles.card}>
                    {FAQS.map((faq, index) => (
                        <Pressable
                            key={faq.question}
                            accessibilityRole="button"
                            accessibilityLabel={faq.question}
                            onPress={() => Alert.alert(faq.question, faq.answer)}
                            style={({ pressed }) => [styles.faqRow, index < FAQS.length - 1 && styles.divider, pressed && styles.rowPressed]}
                        >
                            <Feather color="#35445C" name="help-circle" size={18} strokeWidth={1.7} />
                            <Text style={styles.faqText}>{faq.question}</Text>
                            <Feather color="#64748B" name="chevron-right" size={18} />
                        </Pressable>
                    ))}
                </View>

                <Text style={[styles.sectionTitle, styles.contactTitle]}>Fale conosco</Text>
                <View style={styles.contactGroup}>
                    <ContactOption
                        icon="message-square"
                        onPress={() => Alert.alert('Chat com o suporte', 'O chat com o suporte será disponibilizado em breve.')}
                        subtitle="Atendimento de segunda a sexta"
                        title="Chat com o suporte"
                    />
                    <ContactOption icon="mail" onPress={openEmail} subtitle="suporte@mova.com" title="Enviar um e-mail" />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

function ContactOption({ icon, onPress, subtitle, title }) {
    return (
        <Pressable accessibilityRole="button" accessibilityLabel={title} onPress={onPress} style={({ pressed }) => [styles.contactRow, pressed && styles.rowPressed]}>
            <View style={styles.contactIcon}>
                <Feather color="#146BE8" name={icon} size={19} strokeWidth={1.8} />
            </View>
            <View style={styles.contactCopy}>
                <Text style={styles.contactName}>{title}</Text>
                <Text style={styles.contactSubtitle}>{subtitle}</Text>
            </View>
            <Feather color="#64748B" name="chevron-right" size={18} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: { backgroundColor: '#F6F9FD', flex: 1 },
    content: { paddingBottom: 32, paddingHorizontal: 16, paddingTop: 15 },
    title: { color: '#0B1B3B', fontSize: 21, fontWeight: '800' },
    subtitle: { color: '#667085', fontSize: 12, marginTop: 6 },
    sectionTitle: { color: '#0B1B3B', fontSize: 13, fontWeight: '800', marginTop: 25 },
    card: { backgroundColor: '#FFFFFF', borderColor: '#DCE5F0', borderRadius: 10, borderWidth: 1, marginTop: 12, overflow: 'hidden' },
    faqRow: { alignItems: 'center', flexDirection: 'row', minHeight: 48, paddingHorizontal: 12 },
    divider: { borderBottomColor: '#E5EAF1', borderBottomWidth: 1 },
    rowPressed: { backgroundColor: '#F4F8FF' },
    faqText: { color: '#35445C', flex: 1, fontSize: 11, marginLeft: 12, marginRight: 8 },
    contactTitle: { marginTop: 39 },
    contactGroup: { gap: 10, marginTop: 12 },
    contactRow: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#DCE5F0', borderRadius: 10, borderWidth: 1, flexDirection: 'row', minHeight: 55, paddingHorizontal: 12 },
    contactIcon: { alignItems: 'center', backgroundColor: '#EAF2FF', borderRadius: 17, height: 34, justifyContent: 'center', width: 34 },
    contactCopy: { flex: 1, marginLeft: 12 },
    contactName: { color: '#0B1B3B', fontSize: 12, fontWeight: '800' },
    contactSubtitle: { color: '#667085', fontSize: 9, marginTop: 4 },
});
