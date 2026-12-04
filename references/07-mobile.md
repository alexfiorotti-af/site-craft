# 07 · Celular

Base adaptada da skill `mobile-native` de Emil Kowalski (ver `NOTICE.md`). O celular é o caso principal: a maior parte das visitas de negócio local chega por ele.

## Base obrigatória (antes do primeiro componente)

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#COR_DO_TOPO_CLARO">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#COR_DO_TOPO_ESCURO">
```

```css
html {
  -webkit-tap-highlight-color: transparent;
  -webkit-text-size-adjust: 100%;
}
html, body { overflow-x: clip; }
input, textarea, select { font-size: max(16px, 1rem); }
button, a, [role="button"] { touch-action: manipulation; }
button, [role="button"] { user-select: none; -webkit-user-select: none; }
@media (hover: hover) and (pointer: fine) {
  /* todas as regras de :hover moram aqui */
}
```

O `templates/base.css` já traz isso.

## Tabela de sintomas

| Sintoma | Causa | Correção |
|---|---|---|
| Hover fica preso depois do toque | toque simula hover | hover dentro de `(hover: hover) and (pointer: fine)` |
| Flash cinza/azul ao tocar | destaque padrão do navegador | `-webkit-tap-highlight-color: transparent` + `:active` próprio |
| Seção maior que a tela, botão escondido | `100vh` conta sem a barra do navegador | `100svh` no hero, `100dvh` em app/gaveta |
| Página dá zoom ao tocar no campo | fonte do campo menor que 16px | campo com 16px; **nunca** `maximum-scale=1` ou `user-scalable=no` |
| Toque parece lento | atraso de duplo toque e feedback só no clique | `touch-action: manipulation` + `:active` |
| Puxar para atualizar atrapalha | rolagem encadeada | `overscroll-behavior: contain` em painéis roláveis |
| Conteúdo cortado no notch | página encaixotada na área segura | `viewport-fit=cover` + `env(safe-area-inset-*)` nos elementos fixos |
| Pressionar seleciona o texto do botão | seleção de texto padrão | `user-select: none` só em controles (nunca no `body`) |
| Carrossel rola a página junto | eixo ambíguo | `scroll-snap` nativo, ou `touch-action: pan-y` na trilha |
| Barra de status com cor errada | um `theme-color` só | um por esquema de cor |
| Rolagem lateral | elemento largo, `100vw`, imagem sem `max-width` | `overflow-x: clip`, `width: 100%`, `img { max-width: 100% }` |

## Teclado e campos

- `type="tel"` e `type="email"` nos campos certos; `inputmode="numeric"` para CEP/ZIP e códigos; `autocomplete` correto (`name`, `tel`, `email`, `postal-code`, `street-address`).
- `enterkeyhint="send"` no último campo do formulário.
- Botão principal do formulário visível com o teclado aberto (`interactive-widget=resizes-content`).

## Elementos fixos

- Barra inferior fixa (ligar / WhatsApp) com `padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px))`.
- Nunca cobrir o conteúdo final: compense com `padding-bottom` no `body` do tamanho da barra.
- Botão flutuante de WhatsApp: um só, sem pular, sem balão animado, longe de outros alvos.

## Testar de verdade

Emulador do navegador não reproduz: hover preso, flash de toque, barra do navegador, zoom em campo, notch, teclado. Sempre que possível, abra no celular real (servidor em `0.0.0.0` e IP da máquina, ou o deploy de preview). Quando não for possível, diga no relatório o que foi verificado só por código.

Larguras de referência para prints: **390x844** (principal), **360x800** (Android comum), **320** (teste de quebra).
