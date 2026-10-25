// Importação de utilitários de configuração moderna (flat config) do ESLint
// Declara ou atualiza os dados usados por este trecho: const { defineConfig, globalIgnores } = require('eslint/config');
const { defineConfig, globalIgnores } = require('eslint/config');
// Importação da configuração oficial de regras recomendadas para o Expo
// Declara ou atualiza os dados usados por este trecho: const expoConfig = require('eslint-config-expo/flat');
const expoConfig = require('eslint-config-expo/flat');

// Exportação da configuração do linter
// Atribui o valor calculado a partir desta expressão: module.exports = defineConfig([
module.exports = defineConfig([
  // Aplica as regras e padrões recomendados do ecossistema Expo
  // Continua a instrução iniciada nas linhas anteriores: expoConfig,
  expoConfig,
  // Define padrões globais de arquivos e diretórios que devem ser ignorados pela verificação
  // Continua a instrução iniciada nas linhas anteriores: globalIgnores(['.expo/*', 'dist/*']),
  globalIgnores(['.expo/*', 'dist/*']),
// Fecha a estrutura aberta nas linhas anteriores.
]);
