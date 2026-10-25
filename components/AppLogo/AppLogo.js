// Importa os componentes nativos de renderização de imagem e folha de estilos do React Native.
// Importa os módulos ou valores indicados: import { Image, StyleSheet } from 'react-native';
import { Image, StyleSheet } from 'react-native';

// Carrega o arquivo da imagem do logotipo oficial do Mova a partir dos ativos locais.
// Declara ou atualiza os dados usados por este trecho: const logoSource = require('../../assets/Logo.png');
const logoSource = require('../../assets/Logo.png');

// Componente visual reutilizável para exibição padronizada do logotipo Mova em cabeçalhos e telas de login.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function AppLogo({ style }) {
export default function AppLogo({ style }) {
    // Devolve o resultado desta função: return (
    return (
        // Renderiza a imagem preservando a proporção de aspecto (contain) e com acessibilidade descrita.
        // Insere este elemento na interface: <Image
        <Image
            accessibilityLabel="Mova"
            resizeMode="contain"
            source={logoSource}
            style={[styles.logo, style]}
        />
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos básicos de dimensões padrão do logotipo.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: logo: {
    logo: {
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: width: 140,
        width: 140,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
