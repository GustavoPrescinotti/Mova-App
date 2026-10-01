// Importa a função oficial do Expo para registrar o componente raiz do aplicativo móvel.
import { registerRootComponent } from 'expo';

// Importa o componente principal da aplicação onde residem as rotas e navegação.
import App from './App';

// Registra o componente App como o ponto de entrada principal do projeto Mova no React Native/Expo.
// Essa função assegura a inicialização adequada tanto no Expo Go quanto em compilações nativas (Android/iOS).
registerRootComponent(App);
