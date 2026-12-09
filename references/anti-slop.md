# Anti-slop

Os sinais que fazem um site parecer gerado por IA. Os códigos `SC` são verificados por `scripts/lint.mjs`; o resto exige olhar a página renderizada.

Todos podem ser a escolha certa quando o **brief pede** aquele visual. O problema é aparecerem por reflexo, em qualquer nicho.

## Visual

| Sinal | Código | Em vez disso |
|---|---|---|
| Degradê roxo-azul ou violeta-rosa | SC38 | um acento sólido da marca |
| Texto com degradê | SC39 | cor sólida; destaque por peso ou tamanho |
| Palavra em itálico/cor dentro do título | SC15 | título numa voz só |
| Rótulo em CAIXA ALTA espaçada acima de cada título | SC41 | rótulo na fonte do texto, caixa normal, ou nenhum |
| Numeração 01 / 02 / 03 em coisa que não é sequência | SC18 | sem número; número só em passo a passo real |
| Seta colada no texto do botão ("Saiba mais →") | SC17 | verbo claro no botão |
| Metadados unidos por pontos medianos (A · B · C) | SC16 | quebra de linha, colunas ou divisores |
| Emoji como ícone | SC14 | uma família de ícones SVG |
| Fundo `#000` / `#fff` puros em página de marca | SC46 | neutros tingidos |
| Mais de 3 famílias de fonte | SC40 | 1 ou 2 |
| Kit de cartões: tudo em cartões iguais, mesmo raio, mesma sombra | — | lista, tabela, foto + texto, texto corrido |
| Cartão dentro de cartão | — | divisor ou espaço |
| Ícone em círculo colorido em cada cartão | — | ícone só quando informa; ou nenhum |
| Bolhas desfocadas / brilho decorativo de fundo | — | fundo liso ou textura do material do nicho |
| Vidro fosco decorativo | — | superfície sólida |
| Borda grossa colorida à esquerda do cartão | — | degrau de tom ou nada |
| Mockup de navegador/celular desenhado à mão | — | print real do produto |
| Faixa de logos "como visto em" sem logos reais | SC19 | seção ausente |
| Hero "número grande + legenda + selo + degradê" por reflexo | — | a assinatura do cliente |
| Fade-up em todas as seções | — | uma entrada no hero |
| Visual creme + serifa + terracota sem pedido | — | direção do nicho |
| Fundo quase preto + acento neon sem relação com a marca | — | direção do nicho |

## Portfólio (sites do mesmo estúdio parecidos entre si)

Um site pode passar em tudo acima e ainda ser igual aos anteriores do estúdio. Sinais e o que fazer em `12-variacao.md`; medição com `scripts/dna.mjs --comparar`.

| Sinal | Em vez disso |
|---|---|
| Hero sempre dividido (texto à esquerda, foto à direita) | um dos 12 arquétipos, diferente do site anterior |
| Sempre serifa nos títulos + sem serifa no texto | uma das 7 estratégias tipográficas |
| Fundo creme/bege em todo cliente | outra família de fundo |
| Ajustes sempre no meio (4–5 · 3 · 4) | pelo menos um ajuste num extremo |
| Mesma sequência de seções em todo site | ritmo próprio; juntar, reordenar, trocar a mecânica |
| Retrato do profissional como assinatura em todo site de saúde | assinatura vinda de outro material (o espaço, o resultado, a ferramenta) |

## Código

| Sinal | Código |
|---|---|
| `transition: all` | SC30 |
| animar `width/height/top/left/margin/padding` | SC31 |
| movimento sem `prefers-reduced-motion` | SC32 |
| sem `:focus-visible` / `outline: none` sem substituto | SC33, SC52 |
| `:hover` fora de `(hover: hover)` | SC34 |
| `100vh` | SC35 |
| `overflow-x: hidden` em html/body, `100vw` | SC36, SC37 |
| animação de `scale(0)` | SC44 |
| `ease-in` em interface | SC45 |
| cores literais espalhadas fora do `:root` | SC47 |

## Texto

Ver `09-texto.md`. O lint pega resíduos (SC19), palavras gastas (SC20), avatares falsos (SC21) e ano velho no copyright (SC22).

## Revisão (o que só o olho pega)

Com os prints de 1440x900 e 390x844 na frente, responda sim/não:

1. A primeira tela diz o que é vendido, para quem e qual é a ação, sem rolar?
2. Existe **uma** assinatura memorável feita com material real do cliente?
3. Se eu trocasse o nome e o logo, o site serviria para um concorrente? (Se sim, falta especificidade.)
4. Alguma seção é um bloco genérico que qualquer site teria?
5. Duas seções seguidas têm a mesma composição?
6. Margens esquerda e direita iguais; nada encostando na borda no celular?
7. Hierarquia clara: dá para ler a página só pelos títulos?
8. Alguma coisa aparece duas vezes (mesmo fato, mesma foto)?
9. Algum espaço vazio grande demais ou seção apertada demais?
10. Alguma prova inventada, número redondo sem fonte, depoimento genérico?

Qualquer "sim" ruim é corrigido antes da entrega, ou vai para o relatório com o motivo.
