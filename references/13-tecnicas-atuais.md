# 13 · Técnicas atuais e velocidade

Recursos nativos do navegador que dão cara de 2026 **sem** biblioteca pesada. Regra: todo efeito tem fallback (a página funciona e fica bonita sem ele) e cabe no orçamento de peso abaixo.

## Orçamento de peso (página inicial, celular)

| Item | Teto |
|---|---|
| HTML | 80 KB |
| CSS | 45 KB |
| JavaScript próprio | 30 KB (zero framework em runtime em site institucional) |
| Fontes | 2 arquivos `woff2`, 90 KB somados (variáveis e com subconjunto latino) |
| Imagem do LCP | 150 KB no celular, AVIF ou WebP, `fetchpriority="high"`, sem `loading="lazy"` |
| Terceiros | carregados depois da interação ou do `load` |

Metas: LCP < 2.0s, INP < 150ms, CLS < 0.05 no celular. O lint verifica o orçamento (SC60) e o LCP preguiçoso (SC61).

## Navegação quase instantânea

**Speculation Rules**: o navegador pré-carrega ou pré-renderiza a próxima página quando o visitante passa o mouse ou começa a tocar no link.

```html
<script type="speculationrules">
{ "prerender": [{ "where": { "href_matches": "/*" }, "eagerness": "moderate" }] }
</script>
```

Não aplique em links que fazem ação (sair, carrinho) nem em páginas com métricas que contam visita no carregamento sem tratar `document.prerendering`.

**View Transitions entre páginas** (site estático, sem JS):

```css
@view-transition { navigation: auto; }
.site-header { view-transition-name: header; }
.hero-media { view-transition-name: hero-media; }
@media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }
```

A transição liga a foto do card à foto da página do serviço, como num app.

## Movimento ligado à rolagem, sem biblioteca

```css
@supports (animation-timeline: view()) {
  .reveal {
    animation: surge linear both;
    animation-timeline: view();
    animation-range: entry 0% cover 30%;
  }
  @keyframes surge { from { opacity: 0; transform: translateY(24px); } }
}
```

- Barra de progresso de leitura com `animation-timeline: scroll()`.
- Título com eixo de fonte variável mudando com a rolagem (`font-variation-settings` animado na timeline).
- Sempre dentro de `@supports` e respeitando `prefers-reduced-motion`.

## Sequência de quadros na rolagem (estilo lançamento de produto)

Para uma transformação real (antes/depois de obra, produto montando), um vídeo vira quadros que avançam com a rolagem num `<canvas>`.

- Só no hero ou numa seção, nunca na página inteira.
- 60 a 120 quadros, AVIF/WebP a 960px de largura no celular; carregue os primeiros 10, o resto depois do `load`.
- Primeiro quadro como imagem estática (é o LCP e o fallback com reduced-motion).
- Alternativa mais leve: `<video>` curto, mudo, sem áudio, com `currentTime` ligado à rolagem, ou só um loop.

## CSS moderno que muda a cara

| Recurso | Uso |
|---|---|
| `@container` | componentes que se adaptam ao espaço que ocupam, não à tela |
| `:has()` | estilo do pai pelo estado do filho (card com imagem, formulário com erro) |
| `@starting-style` | entrada de elementos sem JS |
| `interpolate-size: allow-keywords` | acordeão animando até `height: auto` |
| Anchor positioning | tooltip e menu presos ao gatilho sem cálculo em JS |
| `text-wrap: balance / pretty` | títulos e parágrafos sem palavra órfã |
| `light-dark()` + `color-scheme` | tema claro/escuro com uma declaração |
| `color-mix(in oklch, …)` | tons derivados do acento |
| `content-visibility: auto` + `contain-intrinsic-size` | seções longas abaixo da dobra renderizam só quando chegam perto |
| `scroll-snap` | galerias horizontais nativas |
| `@property` | animar uma variável (ângulo, porcentagem) com tipo declarado |
| `<dialog>` e `popover` | modal e menu acessíveis, sem biblioteca |

## Textura e profundidade leves

- Grão sutil com SVG `feTurbulence` em `background-image` (data URI de 1–2 KB), opacidade 3–6%.
- Sombra de cor (tingida pelo acento) em vez de cinza, só no que flutua.
- Recorte de imagem com `clip-path` (arco, chanfro, forma do material do nicho) em vez de cartão com borda.
- Máscara em degradê (`mask-image`) para foto que se dissolve no fundo.

## Imagens

- AVIF primeiro, WebP de fallback (`<picture>`), `srcset` com 400/800/1200/1600.
- `decoding="async"` fora do LCP.
- Proporção definida (`width`/`height` ou `aspect-ratio`) em todas.
- Um tratamento de cor coerente em todas as fotos (mesmo balanço, mesmo contraste) vale mais que qualquer efeito.

## Fontes

- Variável quando possível (um arquivo para todos os pesos).
- Subconjunto latino (`unicode-range`) e só os eixos usados.
- `font-display: swap` + fallback com `size-adjust` (ver `data/fontes.md`).
- Pré-carregar apenas a fonte dos títulos do hero.
