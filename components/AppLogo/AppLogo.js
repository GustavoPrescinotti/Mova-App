import { Image, StyleSheet } from 'react-native';

const logoSource = require('../../assets/Logo.png');

/**
 * Logo oficial do Mova. O React Native escolhe automaticamente as versões
 * @2x e @3x de acordo com a densidade da tela.
 */
export default function AppLogo({ style }) {
    return (
        <Image
            accessibilityLabel="Mova"
            resizeMode="contain"
            source={logoSource}
            style={[styles.logo, style]}
        />
    );
}

const styles = StyleSheet.create({
    logo: {
        height: 48,
        width: 140,
    },
});
