# Visão computacional no Mova

O acompanhamento de exercícios usa MediaPipe Pose e CameraX localmente no Android. Os quadros da câmera não são enviados para a API: o JavaScript recebe somente os pontos normalizados do corpo, o ângulo calculado e os eventos de repetição.

## Fluxo do paciente

O atendimento do exercício acontece em três etapas, sempre para o exercício selecionado pelo paciente.

### 1. Avaliação antes do exercício

1. O paciente abre **Exercícios** e escolhe um exercício prescrito.
2. Informa as notas de **dor**, **desconforto** e **dificuldade**, todas de 0 a 10.
3. Ao tocar em **Registrar antes e começar**, o aplicativo cria a avaliação no backend.
4. Se o dispositivo Android for compatível e o exercício possuir configuração de visão, a câmera é aberta automaticamente.

### 2. Execução com visão computacional

1. A câmera detecta a pose do paciente e envia os pontos corporais para a camada JavaScript.
2. A lógica específica do exercício reconhece a posição inicial, a posição final e possíveis erros de execução.
3. As posições inicial e final precisam permanecer no alvo por seis quadros para evitar contagens acidentais.
4. Somente o ciclo posição inicial → posição final → posição inicial conta como repetição.
5. O aplicativo orienta o paciente em tempo real, conta repetições válidas e rejeitadas e controla as séries e os intervalos prescritos.
6. Ao concluir a última série, a tela da câmera é encerrada automaticamente e o paciente retorna ao cartão do mesmo exercício.

### 3. Avaliação depois do exercício

1. O formulário **Depois do exercício** é exibido no cartão original.
2. As quantidades de repetições corretas e incorretas são preenchidas pela visão computacional e ficam bloqueadas para edição manual.
3. O paciente informa novamente as notas de **dor**, **desconforto** e **dificuldade**.
4. Enquanto as notas são preenchidas, o aplicativo compara os valores com a avaliação inicial e informa se cada item melhorou, piorou ou permaneceu igual.
5. Ao tocar em **Salvar e ver resultado**, o aplicativo finaliza a avaliação no backend com as notas antes e depois, as repetições medidas e o resumo dos erros detectados.

### 4. Resultado da melhora

1. Depois de salvar as notas finais, o paciente é levado para a tela **Resultado do exercício**.
2. A tela mostra os valores antes e depois de dor, desconforto e dificuldade.
3. Cada indicador informa claramente se melhorou, aumentou ou permaneceu igual.
4. As repetições corretas e as tentativas rejeitadas pela câmera também são apresentadas.
5. O resultado é identificado como autorrelato do paciente e não substitui a avaliação clínica do fisioterapeuta.

A execução com câmera e a tela de resultado são exclusivas do perfil do paciente. O fisioterapeuta configura a prescrição e os parâmetros do exercício, mas não acessa a execução por visão computacional.

Se a câmera não estiver disponível ou o exercício ainda não possuir configuração de visão, o aplicativo mantém o fluxo manual para que o paciente consiga concluir a avaliação.

## Campos esperados no exercício

Obrigatórios para a visão:

- `nome`
- `series`
- `repeticoes`
- `angulo_inicial` e `angulo_final`, ou `angulo_maximo` e `angulo_minimo`
- articulação em `numero_articulacao`, `numero_ponto`, `ponto_observacao` ou `articulacao`

O campo de articulação pode conter o número MediaPipe ou um dos nomes suportados: ombro, cotovelo, quadril, joelho ou tornozelo, nos lados esquerdo e direito.

Opcionais:

- `tolerancia` (padrão: 15 graus)
- `tempo_minimo`
- `tempo_maximo`
- `intervalo` entre séries, em segundos

Números MediaPipe aceitos: `11`, `12`, `13`, `14`, `23`, `24`, `25`, `26`, `27` e `28`.

## Desenvolvimento Android

O detector é um módulo Expo local em `modules/mova-pose-camera`. Como contém código nativo, ele não funciona no Expo Go. Gere e instale um development build:

```powershell
npx expo prebuild --clean --platform android
npx expo run:android
```

Depois de instalado o development build, mudanças somente em JavaScript podem ser testadas com `npx expo start`.

Validações disponíveis:

```powershell
npm run test:vision
npm run lint
```

O modelo `pose_landmarker.task` fica empacotado no módulo Android. Ao alterar Kotlin, dependências nativas ou o modelo, é necessário recompilar o aplicativo.
