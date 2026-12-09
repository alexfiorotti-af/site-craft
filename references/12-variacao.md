# 12 · Variação (anti-mesmice)

O Piso tira a cara de IA de **um** site. Esta referência tira a cara de **fábrica** de um **portfólio**: quando o mesmo estúdio faz dez sites com a mesma skill, cada decisão "segura" se repete e todos ficam parecidos, mesmo com fontes e cores diferentes.

Os sinais típicos de portfólio repetido:

- hero sempre dividido em duas colunas (texto à esquerda, foto à direita) com título em serifa, dois botões em pílula e uma linha de estrelas;
- fundo creme ou bege em todo cliente, com uma faixa escura para contraste;
- os três ajustes sempre no meio (variação 4–5, movimento 3, densidade 4);
- a mesma sequência de seções: hero → serviços → trabalhos → avaliações → sobre → agendar → como chegar → dúvidas;
- sempre título serifado + texto sem serifa.

## 1. A regra da distância

Antes de escolher a direção, leia o **registro de portfólio** do estúdio (modelo em `templates/PORTFOLIO.md`; a camada de marca diz onde ele fica). Se não houver registro, use os últimos sites que você consegue ver na pasta ou no GitHub do estúdio e crie o registro.

Cada site novo precisa ser diferente dos **últimos 5** em pelo menos **3 dos 6 eixos**:

| Eixo | Exemplos de valores |
|---|---|
| **Arquétipo do hero** | ver §2 |
| **Estratégia tipográfica** | ver §3 |
| **Família de fundo** | ver §4 |
| **Mecânica de destaque** | ver §5 (a seção que ninguém mais tem) |
| **Ritmo da página** | sequência e quantidade de seções, onde fica a ação |
| **Assinatura** | o elemento memorável (retrato, anel, produto, antes/depois, mapa…) |

E duas regras duras:

- O **mesmo arquétipo de hero não aparece em dois sites seguidos**.
- A **mesma família tipográfica de títulos não aparece em dois sites seguidos** nem mais de 2 vezes nos últimos 10.

Rode `node scripts/dna.mjs <pasta-do-build> --comparar <PORTFOLIO.md>` para medir a distância. Registre o resultado no `DESIGN.md` e acrescente a linha do novo site ao registro no fechamento.

## 2. Arquétipos de hero

O hero dividido (texto + foto lado a lado) é **um** arquétipo entre muitos, não o padrão.

| Arquétipo | Como é | Bom quando |
|---|---|---|
| **Dividido** | texto de um lado, imagem do outro | a foto e o texto pesam igual; usar pouco |
| **Sangria total** | foto ou vídeo ocupando a tela, texto sobreposto num canto com área de leitura | o lugar ou o trabalho é deslumbrante |
| **Tipográfico** | só tipografia enorme (o nome do serviço, a cidade, o preço), imagem pequena ou nenhuma | marca com voz forte, material visual fraco |
| **Faixa editorial** | título largo em cima, imagem panorâmica em toda a largura embaixo | arquitetura, obras, imóveis, restaurantes |
| **Mosaico** | 3 a 7 imagens em grade irregular com o título entre elas | muito material bom (salão, obra, comida) |
| **Ferramenta** | o hero é um controle: calculadora de orçamento, seletor de horário, simulador de antes/depois | o visitante decide rápido se puder experimentar |
| **Lista-índice** | o hero é a lista dos serviços/projetos, grande, cada item revela uma imagem ao passar | portfólio, estúdio, clínica com muitos tratamentos |
| **Antes/depois** | comparador arrastável ocupando o hero | estética, odontologia, reforma, limpeza |
| **Mapa vivo** | a área atendida como mapa/lista de cidades com o contato | serviço local com área definida |
| **Ficha técnica** | layout de ficha: dados, números reais, especificações em tabela | indústria, serviços técnicos, B2B |
| **Sequência de rolagem** | imagem ou vídeo que avança quadro a quadro com a rolagem (estilo lançamento de produto) | produto físico ou transformação; só com orçamento de peso (ver `13-tecnicas-atuais.md`) |
| **Retrato editorial** | retrato do profissional como capa de revista, tipografia sobreposta | marca pessoal; não usar em dois sites de saúde seguidos |

## 3. Estratégias tipográficas

Não é só trocar a fonte: é trocar a **lógica**.

| Estratégia | Como |
|---|---|
| **Serifa + sem serifa** | o par clássico; o mais usado, portanto o mais vigiado pela regra da distância |
| **Uma grotesca só** | uma família, hierarquia por peso e largura (ex.: título 800 condensado, texto 400) |
| **Condensada de impacto** | títulos condensados em caixa alta sólidos (não espaçados), texto neutro |
| **Mono como tempero** | monoespaçada em números, horários e dados reais (só quando há dados) |
| **Serifa só** | serifa de texto em tudo, editorial, sem sem-serifa |
| **Variável viva** | uma fonte variável com um eixo (peso, largura, óptico) mudando com a rolagem ou o hover |
| **Escala extrema** | título gigante (12–20vw) + texto pequeno; o contraste de tamanho é a identidade |

## 4. Famílias de fundo

| Família | Exemplos |
|---|---|
| **Claro quente** | creme, linho, papel (a mais usada: vigiar) |
| **Claro frio** | branco gelo, cinza névoa, azul papel |
| **Mineral** | cinza pedra, grafite claro, concreto |
| **Escuro** | quase preto tingido, azul noite, verde floresta |
| **Cor como fundo** | a cor da marca saturada ocupando seções inteiras (color blocking) |
| **Fotográfico** | a imagem é o fundo de seções inteiras |

## 5. Mecânicas de destaque

Pelo menos **uma** seção por site usa uma mecânica que não é "título + grade de cartões". Escolha a que serve ao conteúdo:

- galeria com rolagem horizontal e encaixe (`scroll-snap`);
- cartões empilhando ao rolar (`position: sticky` em sequência);
- título fixo à esquerda e conteúdo rolando à direita;
- lista de serviços que troca a imagem ao lado conforme o item ativo;
- comparador antes/depois arrastável;
- letreiro contínuo (marquee) de avaliações reais ou cidades atendidas, com pausa;
- linha do tempo do processo com progresso ligado à rolagem;
- abas que trocam o conteúdo sem recarregar;
- calculadora de orçamento ou seletor de horários;
- mapa com a lista de cidades atendidas.

## 6. Três rotas antes de construir

No passo 3 do fluxo, gere **três rotas realmente diferentes** (cada uma com arquétipo de hero, estratégia tipográfica e família de fundo distintos), não três tons da mesma ideia. Para cada rota: uma frase de conceito, os 6 eixos e o risco.

- Com o usuário presente: mostre as três (texto curto, ou miniaturas num artifact de Design quando houver) e siga com a escolhida.
- Sem ninguém para responder: escolha a rota **mais distante do portfólio** que ainda serve ao nicho, e diga qual foi.

Exploração vale mais pela amplitude: pense em extremos antes de recuar para o que é viável.

## 7. Diferenciação local

Quando o site é de negócio local, abra os sites de 3 a 5 concorrentes da mesma cidade (busca ou navegador). Anote o padrão que eles repetem (cor, hero, promessa, fotos) e escolha conscientemente o oposto em pelo menos dois eixos. Registre no `DESIGN.md` § Contexto.
