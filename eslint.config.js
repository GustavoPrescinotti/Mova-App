// Importação de utilitários de configuração moderna (flat config) do ESLint
const { defineConfig, globalIgnores } = require('eslint/config');
// Importação da configuração oficial de regras recomendadas para o Expo
const expoConfig = require('eslint-config-expo/flat');

// Exportação da configuração do linter
module.exports = defineConfig([
  // Aplica as regras e padrões recomendados do ecossistema Expo
  expoConfig,
  // Define padrões globais de arquivos e diretórios que devem ser ignorados pela verificação
  globalIgnores(['.expo/*', 'dist/*']),
]);
