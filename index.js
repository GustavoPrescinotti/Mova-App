// Importa a função oficial do Expo para registrar o componente raiz do aplicativo móvel.
// Importa os módulos ou valores indicados: import { registerRootComponent } from 'expo';
import { registerRootComponent } from 'expo';

// Importa o componente principal da aplicação onde residem as rotas e navegação.
// Importa os módulos ou valores indicados: import App from './App';
import App from './App';

// Registra o componente App como o ponto de entrada principal do projeto Mova no React Native/Expo.
// Essa função assegura a inicialização adequada tanto no Expo Go quanto em compilações nativas (Android/iOS).
// Continua a instrução iniciada nas linhas anteriores: registerRootComponent(App);
registerRootComponent(App);
