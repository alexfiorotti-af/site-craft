# 02 · Tipografia

A tipografia carrega a personalidade da página. Quase sempre é o eixo que mais separa um site feito de um site gerado.

## Escolha

- **Uma ou duas famílias.** Duas só quando forem claramente diferentes (uma serifada de display + uma sem serifa de texto, por exemplo). Três é o teto absoluto, com a terceira num papel só (números, código).
- **Fuja do padrão de sempre** como voz da marca: Inter, Roboto, Poppins, Montserrat, Open Sans e Lato servem como texto de interface, mas não dão identidade sozinhas. Se usar uma delas no texto, a personalidade vem da fonte de títulos.
- **Serifa nos títulos + sem serifa no texto não é a única estratégia.** Veja as sete estratégias em `12-variacao.md` § 3 e não repita a do site anterior do estúdio.
- A fonte vem do nicho e do material (`data/fontes.md` tem pares por sensação). Escritório de advocacia pede autoridade e leitura longa; obra e reforma pedem robustez; beleza pede refinamento sem cursiva clichê.
- Toda fonte por token: `--font-display`, `--font-text` (e `--font-mono` se houver código ou números técnicos).
- Carregue só os pesos usados, com `font-display: swap` e fallback de métrica próxima (`size-adjust`, ou o fallback de sistema mais parecido) para não pular o layout.
- Prefira fontes com licença aberta (Google Fonts, Fontshare, OFL). Fonte paga só se o cliente tiver licença.

## Escala

- Corpo **16px no mínimo** (17–18px em páginas de leitura). Texto de apoio 14px no mínimo; abaixo disso só em legenda curta.
- Escala com razão fixa: 1.2 (interface densa), 1.25 (padrão), 1.333 ou mais (editorial, landing). Use `clamp()` para os títulos: `font-size: clamp(2.25rem, 1.5rem + 3vw, 4.5rem)`.
- Poucos tamanhos: 5 ou 6 no site inteiro. Hierarquia vem de peso, cor e espaço antes de vir de mais um tamanho.
- Título: entrelinha 1.0–1.15, `letter-spacing` levemente negativo em tamanhos grandes (−0.01 a −0.03em). Corpo: entrelinha 1.5–1.7. Serifa no corpo pede um pouco mais de entrelinha que sem serifa.

## Ritmo e medida

- Linha de texto entre 45 e 75 caracteres (`max-width: 65ch` no parágrafo).
- `text-wrap: balance` em títulos e `text-wrap: pretty` em parágrafos (evita palavra sozinha na última linha).
- Alinhado à esquerda por padrão. Centralizado só em blocos curtos (até 3 linhas) e nunca em mais grupos do que os alinhados à esquerda.
- Números que mudam ou se comparam (preços, tabelas, contadores): `font-variant-numeric: tabular-nums`.
- `-webkit-font-smoothing: antialiased` no `html` para o texto não engordar no macOS.

## Os vícios que denunciam

- Uma palavra em itálico, negrito ou cor diferente dentro do título. Título é uma voz só; ênfase vem de quebra de linha, de uma segunda linha em outro tamanho ou do título inteiro em destaque.
- Rótulo pequeno em CAIXA ALTA espaçada acima de cada título (eyebrow). Rótulo, legenda, cabeçalho de tabela e link de menu usam a fonte do texto, um passo menor, em caixa normal.
- Fonte monoespaçada para rótulos e datas quando o site não tem nada de código.
- Itálico no título inteiro como enfeite.
- Título com mais de duas linhas no celular por falta de `clamp()`.
- Peso 300 em texto pequeno (some em tela comum).

## Títulos que funcionam

- Hero: até 8 palavras, dizendo o que é vendido e para quem, ou o resultado concreto. Uma frase de apoio de até 20 palavras.
- Títulos de seção dizem o conteúdo da seção ("Atendemos de Framingham a Natick"), não uma categoria ("Nossa cobertura").
- Uma página com mais de 6 títulos começando com o mesmo padrão ("Nosso…", "Por que…") está no piloto automático.
