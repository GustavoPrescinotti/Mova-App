// Importa os componentes nativos de renderização de imagem e folha de estilos do React Native.
import { Image, StyleSheet } from 'react-native';

// Carrega o arquivo da imagem do logotipo oficial do Mova a partir dos ativos locais.
const logoSource = require('../../assets/Logo.png');

// Componente visual reutilizável para exibição padronizada do logotipo Mova em cabeçalhos e telas de login.
export default function AppLogo({ style }) {
    return (
        // Renderiza a imagem preservando a proporção de aspecto (contain) e com acessibilidade descrita.
        <Image
            accessibilityLabel="Mova"
            resizeMode="contain"
            source={logoSource}
            style={[styles.logo, style]}
        />
    );
}

// Estilos básicos de dimensões padrão do logotipo.
const styles = StyleSheet.create({
    logo: {
        height: 48,
        width: 140,
    },
});
