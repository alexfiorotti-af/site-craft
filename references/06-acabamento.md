# 06 · Acabamento

Os detalhes que ninguém nota individualmente e que, somados, fazem o site parecer caro.

## Estados (todo controle tem os oito)

| Estado | Como |
|---|---|
| repouso | o estilo base |
| hover | só em `(hover: hover)`; mudança pequena de fundo ou sublinhado |
| foco (`:focus-visible`) | anel de 2px com 2px de afastamento (`outline` + `outline-offset`), 3:1 de contraste, **sem transição** |
| pressionado (`:active`) | `scale(0.97)` ou fundo um degrau mais escuro |
| desabilitado | três sinais juntos: cor, cursor e o atributo `disabled`/`aria-disabled`; nunca só opacidade |
| carregando | rótulo trocado + indicador, largura do botão fixa (não pula) |
| erro | mensagem ao lado do campo, ícone + cor + texto, nunca só cor |
| sucesso | confirmação no mesmo lugar da ação, com o mesmo verbo ("Enviar" → "Enviado") |

Borda que muda de espessura no foco empurra o layout: use `outline` ou `box-shadow`, mantendo a borda fixa.

## Superfícies

- **Raio concêntrico**: raio externo = raio interno + espaçamento. Cartão com padding de 8px e botão interno de raio 8px pede cartão com raio 16px. Raios iguais aninhados parecem "beliscados".
- Um raio por nível: ex. página/seção 0, cartão 16–24px, controle 8–12px, pílula 999px.
- **Sombra para elevação, borda para estrutura.** Cartão em repouso se separa por degrau de tom, não por sombra. Sombra (em camadas, transparente) só no que flutua.
- Imagens com um contorno sutil por dentro (`outline: 1px solid rgb(0 0 0 / 0.06); outline-offset: -1px`) para não "vazarem" no fundo claro.
- Sem cartão dentro de cartão. Se precisa agrupar dentro de um cartão, use divisor ou espaço.
- Sem vidro fosco (`backdrop-filter`) decorativo. Vale em barra fixa sobre conteúdo rolando, com fundo legível.

## Alinhamento óptico

- Ícone de "play" e setas parecem descentralizados quando estão matematicamente no centro: desloque 1–2px.
- Botão com ícone + texto: o lado do ícone leva um pouco menos de padding.
- Títulos grandes alinham pela haste da letra, não pela caixa: às vezes −2px de recuo.

## Ícones

- **Uma família** de ícones no site, traço com espessura parecida com o peso do texto ao lado (1.5–2px).
- Contorno por padrão; preenchido só no estado ativo.
- SVG com `currentColor`, um arquivo por ícone, estados via CSS.
- Ícone decorativo com `aria-hidden="true"`; ícone sozinho num botão pede `aria-label`.
- Nada de emoji como ícone, nada de ícone dentro de círculo colorido em cada cartão por reflexo.
- Ícones de marca (WhatsApp, Instagram, Google) nas cores e formas oficiais.

## Áreas de toque

- Mínimo 44x44px no celular, 40x40px em interface densa de desktop. Controle visualmente pequeno ganha área com pseudo-elemento (`::before` com `inset: -8px`).
- Distância mínima de 8px entre alvos.

## Números e dados

- `tabular-nums` em preço, tabela, contador e horário.
- Unidade e moeda menores que o número, alinhadas pela linha de base.
- Zero aparece como zero, vazio é tratado como estado (não um traço solto).

## Detalhes do navegador

- `::selection` com o acento suave, `accent-color` para checkbox/radio nativos, `caret-color`.
- Links de texto com `text-underline-offset: 0.2em` e espessura `from-font` ou 1px.
- `scroll-margin-top` nas âncoras, `scroll-behavior: smooth` só com reduced-motion respeitado.
- Favicon, `theme-color` e imagem de compartilhamento também carregam a marca (ver `10-fundacoes.md`).

## Estados vazios e erros

- Vazio: uma frase que explica e a ação que resolve ("Nenhum horário livre hoje. Ver amanhã").
- Erro: o que aconteceu e como resolver, na voz da interface, sem pedir desculpas e sem ser vago.
- Página de obrigado depois do formulário: confirma o que acontece agora e quando ("Respondemos pelo WhatsApp em até 1 dia útil" só se o cliente garantir esse prazo).

## Passada de polimento (verbo polir)

1. Estados completos em todos os controles.
2. Raios concêntricos e um raio por nível.
3. Sombras só no que flutua.
4. Ícones de uma família, alinhados opticamente.
5. Áreas de toque.
6. `tabular-nums` e `text-wrap`.
7. Movimento revisado com `05-motion.md`.
8. Lint de novo.

Relate em tabela antes / depois / por quê, com arquivo e linha.
