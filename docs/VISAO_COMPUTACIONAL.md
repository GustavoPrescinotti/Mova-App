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

O paciente vê a imagem e os pontos corporais detectados, o ângulo atual, o alvo e uma orientação destacada na tela. O app solicita melhor enquadramento quando perde a articulação observada. Para cada exercício, compara o movimento com os ângulos configurados pelo fisioterapeuta e rejeita tentativas no sentido oposto, que retornam antes do alvo ou que desrespeitam os tempos prescritos. Em exercícios de cotovelo, também usa ombro e quadril para identificar compensação persistente do tronco ou elevação do ombro; alertas momentâneos são filtrados por três quadros consecutivos. Os motivos das tentativas rejeitadas acompanham o resultado da execução.

As verificações de postura são orientações estimadas pelos pontos da câmera. Dependem de boa iluminação e enquadramento, e não avaliam compensações que não estejam cobertas pelas regras do exercício; o fisioterapeuta continua responsável por avaliar a execução clínica.

### Exercícios em pé, sentado ou deitado

A câmera estima a posição corporal comparando ombros, quadris e joelhos por quatro quadros consecutivos. O paciente vê essa estimativa e pode selecionar **Automático**, **Em pé**, **Sentado** ou **Deitado** na tela. A escolha manual mantém a análise do ângulo e das repetições quando as pernas não aparecem ou quando a perspectiva da câmera torna a estimativa incerta. Trocar a posição reinicia apenas o movimento em andamento, preservando as repetições concluídas.

Se a API incluir os campos opcionais `posicao_corporal`, `posicao` ou `postura` no exercício, a tela usa esse valor como escolha inicial. A escolha **Deitado** não aplica a regra de elevação vertical do ombro; a análise do ângulo, do tempo e da estabilidade do tronco continua disponível. A estimativa automática é uma indicação visual e não bloqueia uma repetição apenas por discordar da posição selecionada, porque uma imagem 2D pode confundir, por exemplo, uma pessoa sentada de frente com uma pessoa em pé.

### 3. Avaliação depois do exercício

1. O formulário **Depois do exercício** é exibido no cartão original.
2. As quantidades de repetições corretas e incorretas são preenchidas pela visão computacional e ficam bloqueadas para edição manual.
3. O paciente informa novamente as notas de **dor**, **desconforto** e **dificuldade**.
4. Enquanto as notas são preenchidas, o aplicativo compara os valores com a avaliação inicial e informa se cada item melhorou, piorou ou permaneceu igual.
5. Ao tocar em **Salvar e ver resultado**, o aplicativo envia o vídeo da execução e só então finaliza a avaliação no backend com as notas antes e depois, as repetições medidas e o resumo dos erros detectados. Se o envio falhar, mantém a tela e permite tentar novamente.

### 4. Resultado da melhora

1. Depois de salvar as notas finais, o paciente é levado para a tela **Resultado do exercício**.
2. A tela mostra os valores antes e depois de dor, desconforto e dificuldade.
3. Cada indicador informa claramente se melhorou, aumentou ou permaneceu igual.
4. As repetições corretas e as tentativas rejeitadas pela câmera também são apresentadas.
5. O resultado é identificado como autorrelato do paciente e não substitui a avaliação clínica do fisioterapeuta.

### Percentual e qualidade da execução

Para cada execução, o percentual de acerto é calculado por:

`repetições corretas ÷ (repetições corretas + tentativas rejeitadas) × 100`

O resultado é arredondado para o inteiro mais próximo e classificado da seguinte forma:

- **Excelente:** de 90% a 100%.
- **Boa:** de 75% a 89%.
- **Regular:** de 60% a 74%.
- **Precisa melhorar:** abaixo de 60%.
- **Não avaliada:** nenhuma tentativa registrada.

A mesma regra é usada no resultado imediato do paciente e nos históricos consultados pelo paciente e pelo fisioterapeuta.

A execução com câmera e a tela de resultado são exclusivas do perfil do paciente. O fisioterapeuta configura a prescrição e os parâmetros do exercício e pode rever o vídeo gravado pelo paciente no histórico Web, desde que mantenha o vínculo com ele.

### Vídeo no histórico Web

- O Android grava a imagem da câmera, sem áudio, durante a execução. O paciente vê um aviso de gravação na tela.
- O arquivo MP4 é enviado para `POST /mobile/me/avaliacoes/<id>/video` antes da finalização da avaliação. O upload usa o token do paciente e aceita até 50 MB.
- O backend armazena o vídeo em `Mova---Back/videos_exercicios_privados`, fora da rota pública `/uploads`. A pasta deve estar em armazenamento persistente e protegida no backup e nas permissões do servidor.
- O histórico Web marca as avaliações com vídeo; ao tocar em **Analisar vídeo**, o navegador busca o arquivo com o token do fisioterapeuta. `GET /avaliacoes/<id>/video` confirma o vínculo profissional-paciente antes de entregá-lo.
- Os vídeos ficam disponíveis por 30 dias após o envio. O backend os remove na consulta ou na limpeza periódica, que roda a cada hora. Essa exclusão é definitiva; a política de backups precisa respeitar o mesmo prazo.
- O suporte simultâneo a preview, análise corporal e gravação depende da câmera do aparelho. Se essa combinação não for suportada, o aplicativo exibe erro; é necessário validar em aparelho real.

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
- `posicao_corporal`, `posicao` ou `postura`: `em_pe`, `sentado` ou `deitado` (padrão: `auto`)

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

Se a tela permanecer em **Iniciando câmera e detector**, instale novamente o aplicativo compilado após a alteração nativa. Agora a tela mostra um erro quando a câmera não entrega imagem em até 15 segundos e oferece **Tentar novamente**. O preview usa o modo compatível do CameraX para funcionar dentro da tela React Native.
