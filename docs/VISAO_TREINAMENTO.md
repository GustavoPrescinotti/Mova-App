# Coleta, treino e avaliação local da visão do Mova

O detector de corpo continua sendo o MediaPipe Pose Landmarker. A nova camada interpreta os pontos extraídos do corpo usando um classificador k-NN local, com rejeição de poses incompletas, ambíguas ou distantes da coleta. Não acompanha o projeto nenhum classificador clínico treinado: ainda é necessário coletar e rotular dados reais autorizados.

A ideia vem do [guia oficial MediaPipe Pose Classification](https://github.com/google-ai-edge/mediapipe/blob/master/docs/solutions/pose_classification.md): exemplos rotulados, normalização corporal e classificação por vizinhos. O guia pertence às soluções antigas; a extração continua usando a API atual do Pose Landmarker. A implementação do Mova foi escrita em JavaScript para o motor existente. Não é uma cópia de código Java/Python.

O filtro usa a maior diferença de coordenadas e depois a diferença média, como no [exemplo oficial PoseClassifier.java do ML Kit](https://github.com/googlesamples/mlkit/blob/master/android/vision-quickstart/app/src/main/java/com/google/mlkit/vision/demo/java/posedetector/classification/PoseClassifier.java). O espelhamento do exemplo genérico foi deliberadamente omitido: esquerdo e direito são lados anatômicos e devem seguir a prescrição.

## O que preparar

O fisioterapeuta deve definir o exercício, lado prescrito, posição corporal, plano da câmera, posições e erros que podem ser identificados com essa câmera. Os rótulos devem ter significado consistente. Uma flexão de cotovelo pode ter `inicio`, `final`, `amplitude_incompleta`, `ombro_elevado`, `tronco_inclinado` e `fora_exercicio`; cada classe precisa de exemplos distintos e revisão profissional.

Uma posição intermediária não é automaticamente uma execução incorreta. Para analisar a repetição inteira, os rótulos por quadro devem ser combinados com as fases, tempos, amplitude e regras posturais do motor. O classificador fornece informação adicional e não substitui essas regras ou decide sozinho se o movimento é seguro.

Colete pessoas, sessões, roupas, iluminação, tamanhos corporais e posições de câmera variados. Inclua exemplos difíceis e negativos que parecem corretos. Muitos quadros quase iguais da mesma gravação não substituem pessoas independentes. O mínimo de três participantes exigido pelo comando serve apenas para permitir a separação técnica em três grupos; não demonstra qualidade clínica. O guia oficial sugere algumas centenas de exemplos para os estados extremos, mas a quantidade adequada ao Mova deve ser decidida a partir dos erros observados em pessoas independentes.

Use pseudônimos aleatórios em `participanteId`; nunca nome, CPF, email ou matrícula. `sessaoId` deve ser único e continuar associado à mesma pessoa. Coordenadas corporais também são dados sensíveis: mantenha os arquivos no local autorizado e compartilhe somente com quem participa da coleta. As ferramentas não acessam a rede nem enviam arquivos para terceiros.

## Arquivo de coleta

A tela profissional de teste de câmera foi retirada do aplicativo; a coleta e a exportação pela interface não estão mais disponíveis. As ferramentas de linha de comando continuam aceitando coletas JSONL autorizadas: cada linha é um objeto completo de um instante. O exemplo abaixo mostra o formato, e não constitui uma amostra treinável:

```javascript
{
  versao: 1,
  participanteId: 'pseudonimo-aleatorio',
  sessaoId: 'sessao-uuid-unica',
  exercicioId: 'id-do-exercicio',
  classe: 'inicio',
  timestampMs: 1250,
  landmarks: [/* exatamente 33 pontos {x,y,z,visibility,presence}; null para ausentes */],
  worldLandmarks: [/* opcional: mesmos 33 pontos em metros, do mesmo quadro */],
  imageWidth: 720,
  imageHeight: 1280,
  groundTruth: { angulo: 158.4, repeticoes: 0 }
}
```

`groundTruth` é opcional e deve vir de anotação independente, por exemplo revisão manual de sessões de avaliação. Sem essas anotações o replay mostra resultados, mas não inventa erro angular ou precisão de contagem. A anotação `repeticoes` é cumulativa: no fim da sessão representa a contagem real total.

Os pontos usados pelo classificador precisam de visibilidade explícita. Para `worldLandmarks`, se a API não fornecer os scores, o coletor ou as ferramentas reaproveitam a visibilidade/presença dos pontos 2D correspondentes do mesmo quadro. Não preencha coordenadas ausentes com zero e não reutilize pontos de um quadro anterior. Quadros sem visibilidade válida são rejeitados.

A [documentação atual do Pose Landmarker para Android](https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker/android) diferencia coordenadas da imagem normalizadas por largura/altura de coordenadas tridimensionais em metros. `--space world` usa as três dimensões; `--space imagem` usa somente `x/y`. Não misture os dois espaços no mesmo modelo. No modo imagem, mantenha a proporção da captura consistente e inclua os ângulos de câmera pretendidos na coleta; o classificador não faz reconstrução 3D a partir de `x/y`.

## Treinar sem GPU

Execute os comandos na pasta `Mova-App` com Node 22 ou superior. Não é necessário instalar bibliotecas de Python nem baixar pesos para este classificador. O treinamento calcula os embeddings e guarda exemplos representativos; o detector de articulações já usa o modelo do MediaPipe.

Guarde coletas em `vision-data/` e artefatos em `vision-models/`, diretórios ignorados pelo Git. Os comandos recusam sobrescrever arquivos existentes; use nomes novos para cada experimento.

```powershell
node tools/vision/cli.mjs train --data vision-data/cotovelo-direito.jsonl --out vision-models/cotovelo-v1.json --report vision-models/cotovelo-v1-relatorio.json --side direito --space world
```

O arquivo deve conter somente um `exercicioId`. Para cada pessoa, todas as sessões permanecem no mesmo grupo. A separação é determinística pela pessoa e pela `--seed`: aproximadamente 60% treino, 20% validação, 20% teste, com no mínimo uma pessoa em cada grupo. O modelo guarda hashes dessas identidades e sessões para detectar avaliação acidental com dados do treinamento; não guarda os identificadores brutos.

A coleta de treino deve conter todas as classes. O comando falha se uma classe só estiver nas pessoas reservadas para validação ou teste. Essa falha indica que a coleta precisa de mais variedade, não que se deva mover a mesma pessoa para vários grupos.

O padrão armazena até 200 embeddings por classe, distribuídos entre pessoas/sessões para reduzir a dominância de uma gravação. `--max-per-class` aceita 1 a 1000; o modelo completo suporta no máximo 5.000 amostras e 100 classes. Em um telefone mais lento, reduza o número de exemplos com validação independente em vez de aumentar sem limite. O app aplica também um limite de tamanho ao importar modelos.

Para um exercício que precisa apenas do braço direito, crie uma lista JSON de pares de índices MediaPipe e passe `--pairs vision-data/pares-cotovelo.json`:

```json
[[12, 14], [14, 16], [12, 16]]
```

O torso sempre usa ombros 11/12 e quadris 23/24 para referência. Portanto, esses quatro pontos precisam estar visíveis mesmo quando os pares se concentram no braço. Os pares padrão do lado selecionado incluem braço e perna; se o enquadramento não mostra todo esse lado, configure pares específicos antes do treino.

Os parâmetros iniciais são pontos de partida de software, não limites clínicos: `--distance 0.25`, `--confidence 0.7`, `--margin 0.15`. Ajuste-os somente usando a validação. Um limite de distância menor aumenta as abstenções; um maior pode aceitar poses diferentes da coleta. O voto é um escore heurístico, não uma probabilidade calibrada de execução correta. O modelo continua com `aprovadoClinicamente: false`.

O relatório inclui matriz de confusão (linha real, coluna predita), sensibilidade, precisão, falsos positivos/negativos por classe, acurácia balanceada, cobertura e motivos das rejeições. `__desconhecido__` indica abstenção; ela conta como erro na acurácia, para evitar que um modelo pareça excelente aceitando só poucos quadros fáceis. Classes ausentes no grupo avaliado ficam com sensibilidade `null`.

## Avaliar em pessoas novas

```powershell
node tools/vision/cli.mjs evaluate --data vision-data/pessoas-independentes.jsonl --model vision-models/cotovelo-v1.json --report vision-models/cotovelo-v1-teste-final.json
```

A avaliação recusa qualquer pessoa ou sessão que aparece no treinamento. Todas as sessões da mesma pessoa devem continuar com o mesmo pseudônimo; trocar o pseudônimo para contornar a verificação invalida o experimento. Não use o relatório final repetidamente para escolher os parâmetros. Preserve um grupo final independente depois de concluir os ajustes na validação.

Além dos resultados agregados, reveja os erros por pessoa, por sessão, por tipo de compensação e por modelo de celular. As métricas por quadro são correlacionadas e não fornecem intervalos de confiança clínicos. Defina critérios de aceitação com o fisioterapeuta antes de liberar o modelo para pacientes.

## Reproduzir uma gravação anotada

O replay recebe uma sequência de landmarks que já foi extraída. Não precisa baixar ou salvar vídeos no repositório. Os timestamps devem aumentar estritamente dentro de cada sessão.

```powershell
node tools/vision/cli.mjs replay --data vision-data/sessao-anotada.jsonl --model vision-models/cotovelo-v1.json --out vision-models/replay-v1.jsonl --report vision-models/replay-v1-resumo.json
```

Para reproduzir também o motor do aplicativo, adicione `--config vision-data/prescricao.json`. Esse JSON deve conter a prescrição que foi usada na sessão (`numero_articulacao`, `angulo_inicial`, `angulo_final`, `tolerancia`, `series`, `repeticoes` e tempos). O replay começa no modo de execução para analisar arquivos históricos e não altera a amplitude prescrita a partir dos rótulos.

```powershell
node tools/vision/cli.mjs replay --data vision-data/sessao-anotada.jsonl --model vision-models/cotovelo-v1.json --config vision-data/prescricao.json --out vision-models/replay-motor-v1.jsonl --report vision-models/replay-motor-v1-resumo.json
```

Com `groundTruth`, o resumo calcula erro médio absoluto angular nos quadros comparáveis, cobertura desses quadros e diferença de contagem no fim de cada sessão. A contagem precisa estar anotada no último quadro da sessão: uma anotação parcial não será comparada como se fosse o total. Sem referência anotada, essas métricas são `null`. O replay não executa a inferência da câmera e não mede latência nativa, bateria ou precisão do detector em vídeo. Esses itens exigem teste no aparelho, com os vídeos e participantes autorizados.

## Importar e usar no aplicativo

A interface de importação de modelos foi retirada junto com a tela profissional de teste. O motor mantém compatibilidade com modelos locais já existentes; não há novo fluxo de importação pela interface. O `exercicioId`, o lado e o tipo de coordenada devem corresponder à prescrição e aos pontos disponíveis. Um modelo de um exercício não deve ser aplicado automaticamente a outro por usar a mesma articulação.

O classificador devolve `classe: null` quando faltam pontos, a pose é ambígua ou está fora da distribuição. O modo de diagnóstico pode exibir classe, escore, margem e distância. Mantenha a geometria, a visibilidade, os tempos e as compensações do motor como critérios para contar a repetição. O alinhamento vertical do torso no embedding ajuda na variação da câmera, mas também remove sua inclinação global: a regra geométrica de compensação do tronco continua necessária.

Os arquivos exportados contêm coordenadas/embeddings e devem ser tratados como coleta privada mesmo sem nomes. A ferramenta não cria vídeos, não altera a retenção clínica do Drive e não publica um dataset. Compartilhe modelos somente no fluxo autorizado do projeto.

## Testes do software

```powershell
node --test services/vision/classificador.test.mjs tools/vision/dataset.test.mjs
```

As fixtures desses testes são coordenadas matemáticas sintéticas, identificadas como tais. Elas verificam invariância, lados anatômicos, falhas de confiança, rejeição de poses desconhecidas, separação de pessoas/sessões, relatórios e os comandos locais. Uma acurácia de 100% nesses testes não representa desempenho com pacientes. Nenhuma fixture contém dados reais de uma pessoa.
