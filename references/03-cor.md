# 03 · Cor

## O sistema mínimo

Comece com 4 a 6 cores nomeadas e não acrescente sem motivo:

| Token | Papel |
|---|---|
| `--bg` | fundo principal, **levemente tingido** na direção do acento (nunca `#fff` puro em página de marca) |
| `--surface` | um degrau de tom acima ou abaixo do fundo, para cartões e faixas |
| `--ink` | texto principal, um quase-preto tingido (nunca `#000` puro) |
| `--ink-soft` | texto de apoio, ainda com 4.5:1 sobre `--bg` |
| `--line` | bordas e divisores |
| `--accent` | **um** acento de marca: botões principais, links, foco |
| `--accent-ink` | texto sobre o acento (calcule o contraste) |
| `--danger` / `--ok` | estados, só onde há estado |

Proporção de uso aproximada: 60% fundo e superfícies neutras, 30% tinta e apoio, 10% acento. Se o acento aparece em tudo, ele deixa de apontar para alguma coisa.

## Construção em OKLCH

- Declare as cores em `oklch()`: a luminosidade fica previsível, e variações saem por cálculo.
- Neutros com um pouco de croma (0.005 a 0.02) puxados para o matiz do acento: cinza "vivo" em vez de cinza morto.
- Tons de apoio derivados do acento: `color-mix(in oklch, var(--accent) 12%, var(--bg))` para fundos de destaque, `color-mix(in oklch, var(--accent) 80%, black)` para hover.
- White-label: o acento é **uma** variável; tudo que deriva dele usa `color-mix`. Teste com 4 acentos diferentes antes de aprovar.

## Contraste (calcule, não chute)

- Texto normal: **4.5:1**. Texto grande (24px+, ou 18.66px+ em negrito): 3:1.
- Ícones, bordas de campo e anel de foco: **3:1** contra o que está ao lado.
- Confira o caso que mais falha: texto branco sobre o acento e o cinza de apoio sobre a superfície.
- Ferramenta: qualquer calculadora WCAG, ou uma função de contraste no script de build. Registre os pares conferidos no `DESIGN.md`.

## Cor com função

- Cor vai em **dado e estado** (situação de um pedido, disponível/esgotado, hoje), não em moldura.
- Um destaque "precioso" (dourado, por exemplo) aparece em um lugar só.
- Imagens já trazem cor. Página com muita foto pede neutros mais quietos e acento mais contido.

## Modo escuro

- Só quando o público ou o produto pedem (ferramenta usada à noite, tecnologia, entretenimento). Negócio local quase nunca precisa.
- Não é inverter: o fundo escuro é tingido (L 0.15–0.22), as superfícies **sobem** de luminosidade em vez de ganhar sombra, o acento perde um pouco de croma.
- Teste contraste de novo; o cinza de apoio costuma reprovar.
- `color-scheme: light dark` e um `theme-color` por esquema (ver `07-mobile.md`).

## O que denuncia paleta gerada

- Degradê roxo para azul (ou violeta para rosa) em fundo, botão ou texto.
- Texto com degradê (`background-clip: text`).
- Fundo creme + serifa de alto contraste + acento terracota, quando ninguém pediu esse visual.
- Fundo quase preto com um único acento verde-limão ou laranja neon, sem relação com a marca.
- Brilhos e bolhas desfocadas de fundo ("blobs"), vidro fosco decorativo.
- Borda grossa colorida só do lado esquerdo de cartões.
- A mesma sombra cinza suave embaixo de cada cartão. Sombra é para o que flutua (menu aberto, modal, botão flutuante).
- Mais de um acento competindo.

## Cor por nicho

Ponto de partida, não regra: veja a coluna de direção em `data/nichos.md`. O primeiro instinto de cor de um nicho costuma ser o clichê dele (azul-hospital na saúde, rosa e dourado na beleza, verde-folha no orgânico). Comece pelo segundo instinto.
