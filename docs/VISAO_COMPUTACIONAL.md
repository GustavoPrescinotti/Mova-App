# Visão computacional do Mova — Android

O Android usa CameraX e MediaPipe Pose Landmarker no aparelho. O módulo entrega 33 pontos da imagem, pontos tridimensionais estimados em metros, relógio monotônico, dimensões do quadro, tempo de inferência, FPS e luminosidade média da imagem quando disponível. A análise não envia quadros ao servidor. A gravação clínica continua sendo enviada ao Google Drive pelo fluxo da avaliação; o vídeo não é parte do treinamento automático.

## Fluxo do paciente

1. Registrar dor, desconforto e dificuldade antes do exercício prescrito.
2. Enquadrar a articulação ou o corpo inteiro. A preparação exige um segundo de imagem confiável e avisa sobre bordas, distância, iluminação ou orientação da câmera.
3. Tocar em **Começar exercício** assim que o enquadramento estiver pronto. A gravação clínica começa nesta etapa; a preparação não conta repetições. Não há etapa de calibração.
4. Executar o ciclo início → final → início usando os ângulos prescritos. Cada alvo exige permanência medida em milissegundos. A tela oferece pausa, instruções, séries, intervalo e indicadores de movimento.
5. Concluir a última série e informar as notas depois do exercício. O vídeo vai para o Drive antes da finalização. Falhas de envio permitem tentar novamente.

As quantidades detectadas ficam bloqueadas para edição manual. O resultado inclui qualidade indicativa, amplitude e ritmo, separados do percentual legado de repetições aceitas. As estimativas por câmera dependem do enquadramento e precisam ser conferidas pelo fisioterapeuta.

## Prescrição

Os ângulos inicial/final e a tolerância vêm da prescrição. O aplicativo não ajusta automaticamente os alvos a partir dos movimentos do paciente. Se houver dor ou dificuldade, o paciente deve interromper e solicitar orientação ao fisioterapeuta.

Uma posição corporal explicitamente prescrita não pode ser trocada pelo paciente. A seleção manual existe quando a prescrição usa `auto`. A posição automática é estimada por geometria 2D: posições desconhecidas não são convertidas em uma confirmação clínica. Diferenças detectadas na preparação geram orientação; a classificação de posição não interrompe um agachamento apenas porque sua fase baixa parece uma pessoa sentada.

## Processamento

- O ângulo usa os `worldLandmarks` em metros quando disponíveis. O modo 2D usa a proporção real da imagem; o `z` normalizado da imagem não é tratado como coordenada métrica.
- O espaço escolhido permanece fixo na execução. Perder o 3D não alterna silenciosamente para ângulos 2D no meio da repetição.
- Os pontos passam por filtro One Euro, sensível à velocidade e à confiança. Pontos mantidos brevemente para visualização ficam sem confiança e não validam repetições.
- Confirmação, postura e posição usam tempo decorrido, com proteção contra timestamps repetidos, fora de ordem e lacunas da câmera.
- Pausa e perda prolongada da pose descartam somente o ciclo incompleto. Uma lacuna não pode satisfazer a permanência em um alvo.
- O lado anatômico prescrito é preservado. `auto` escolhe o lado visível antes do ciclo; o movimento bloqueia esse lado. Bilateral exige os dois lados visíveis e nos alvos.
- Compensações são opcionais por exercício e dependem dos pontos e da perspectiva necessários: tronco, ombro elevado, cotovelo afastado, joelho medial, simetria e calcanhar. As regras de joelho frontal não são aplicadas a uma vista lateral.
- A inferência nativa permanece em CPU e adapta a frequência até cerca de 20 quadros processados/s. Não há promessa de FPS, temperatura ou bateria sem medição no aparelho.

## Indicadores por repetição

Cada tentativa registra validade e motivo, amplitude, duração estimada da ida/volta, permanência no alvo, velocidade angular média, confiança, espaço de coordenadas e lado usado. O resumo contém nota média, amplitude média, variação de ritmo e aviso de redução de amplitude após pelo menos seis repetições completas. Esse aviso é uma comparação dos movimentos, não um diagnóstico de fadiga.

A nota indicativa usa amplitude (peso 40), postura (25), ritmo (15), estabilidade (10) e permanência (10). Critérios sem dados ficam `null` e seus pesos são excluídos da média. A postura precisa de cobertura suficiente no movimento: esconder o tronco na maior parte da repetição não pode produzir nota 100. Os valores e pesos são parâmetros técnicos iniciais e ainda precisam de validação com profissionais e vídeos anotados.

O percentual legado continua sendo `corretas / (corretas + incorretas) × 100`; ele não é a mesma coisa que a nova nota por critérios.

## Configuração por exercício

O catálogo mantém os ângulos e o identificador anatômico já existentes. `numero_articulacao` é o número do MediaPipe resolvido na tabela PONTOS; um ID de banco não é interpretado automaticamente como número de landmark. Articulação sem mapeamento compatível mantém o fluxo manual.

O formulário do fisioterapeuta salva `parametros_visao` com:

| Campo | Valores/unidade |
| --- | --- |
| `lado` | `esquerdo`, `direito`, `bilateral`, `auto` |
| `posicao_corporal` | `auto`, `em_pe`, `sentado`, `deitado` |
| `plano` | `livre`, `frontal`, `lateral`, `transversal` |
| `enquadramento` | `articulacao`, `corpo_inteiro` |
| `modo_angulo` | `auto`, `2d`, `3d` |
| `compensacoes` | lista de regras suportadas |
| `visibilidade_minima` | 0,5 a 0,95 |
| `confirmacao_ms` | padrão 200 ms |
| `permanencia_ms` | padrão 200 ms |
| `compensacao_ms` | padrão 500 ms |
| `amplitude_minima` | graus, dentro da amplitude prescrita |
| `tempo_minimo`, `tempo_maximo` | segundos |
| `velocidade_minima`, `velocidade_maxima` | graus por segundo |

A orientação de plano é uma estimativa grosseira por câmera única. O plano transversal não é identificado com certeza apenas pela largura dos ombros. O modo bilateral exige ambos os lados nos alvos prescritos, sem alegar uma medição clínica independente de mobilidade de cada lado.

## Classificador de poses e treinamento

A implementação segue a ideia do [exemplo oficial MediaPipe](https://github.com/google-ai-edge/mediapipe/blob/master/docs/solutions/pose_classification.md): normalização pelo torso, vetores entre articulações e k-NN em duas etapas. O detector atual continua sendo o Pose Landmarker; não foi incorporada a API antiga do tutorial.

O classificador preserva o lado anatômico, rejeita pontos ausentes, classes ambíguas e poses distantes dos exemplos. As previsões têm suavização temporal e histerese, são calculadas no máximo cinco vezes/s e aparecem como informação auxiliar no painel técnico. Uma classe aprendida não contorna a visibilidade, os ângulos, o tempo ou as regras da execução.

A tela profissional de teste de câmera foi retirada do aplicativo. O dashboard não oferece coleta de landmarks, exportação JSONL ou importação de modelos. A análise dos exercícios prescritos dos pacientes continua disponível.

Os modelos JSON importados são locais ao aparelho, vinculados ao exercício e ao lado, limitados a 5 MB e 5.000 amostras. Não existe modelo clínico treinado fornecido por padrão. É necessário coletar dados reais, rotular e avaliar pessoas diferentes das usadas no treinamento antes de implantar um modelo. Não há aprendizado automático sobre gravações dos pacientes.

Veja [VISAO_TREINAMENTO.md](VISAO_TREINAMENTO.md) para os comandos de treino, avaliação e reprodução de sessões. A separação usa participante e sessão para evitar que quadros da mesma pessoa vazem entre treino e teste.

## Persistência e armazenamento

O backend mantém dois campos opcionais de texto JSON: `EXERCICIOS.PARAMETROS_VISAO` e `AVALIACAO_EXERCICIO.METRICAS_VISAO`. A migração é idempotente, preserva os registros existentes e valida parâmetros, números finitos e tamanho dos dados. Clientes antigos podem continuar finalizando avaliações sem métricas.

`metricas_visao` contém apenas resumo e repetições. Filtros, modelos e landmarks não são enviados junto da avaliação. O histórico autenticado devolve esses indicadores.

Vídeos clínicos e tutoriais permanecem em pastas privadas separadas no Google Drive. O aplicativo utiliza cache temporário para a captura/envio. Datasets/modelos locais de desenvolvimento são ignorados pelo Git em `/vision-data/` e `/vision-models/`.

## Verificação

```powershell
npm run test:vision
npm run lint
cd android
.\gradlew.bat :app:assembleRelease --no-daemon
```

Use JDK 17 ou superior (o JDK do Android Studio funciona). Mudanças nativas precisam de um APK novo; o módulo não funciona no Expo Go. A versão do MediaPipe mantém suporte ao alinhamento de memória de 16 KB.

Os testes automatizados usam dados sintéticos explicitamente identificados. Eles verificam lógica, contratos, regressões e execução das ferramentas; não medem precisão clínica real. Para medir erro angular, falsos positivos, perda de detecção, bateria e desempenho em celulares diferentes, são necessárias sessões anotadas e testes físicos. O replay só calcula erro quando há referência `groundTruth` fornecida.

Fontes técnicas: [Pose Landmarker Android](https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker/android), [One Euro](https://gery.casiez.net/1euro/), [classificador oficial ML Kit](https://github.com/googlesamples/mlkit/blob/master/android/vision-quickstart/app/src/main/java/com/google/mlkit/vision/demo/java/posedetector/classification/PoseClassifier.java).
