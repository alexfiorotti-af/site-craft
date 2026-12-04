# 05 · Movimento

Síntese das práticas de Emil Kowalski, Jakub Krehel e Jhey Tompkins (ver `NOTICE.md`), reescrita para sites.

## As quatro perguntas, nesta ordem

1. **Deve animar?** Pela frequência:

| Quantas vezes o usuário vê | Decisão |
|---|---|
| Centenas de vezes por dia (atalho de teclado, alternar menu) | Nunca anima |
| Dezenas (hover, troca de aba, linha de lista) | Instantâneo ou ≤150ms só em cor/opacidade |
| Às vezes (modal, gaveta, aviso) | Animação padrão |
| Raro (primeira visita, sucesso de envio, onboarding) | Pode ter um momento de encanto |

Ação disparada por teclado não anima.

2. **Para quê?** Respostas válidas: feedback (o botão afunda ao toque), mudança de estado, continuidade espacial (a gaveta sai por onde entrou), explicação (mostrar como algo funciona), evitar salto brusco. "Fica bonito" só vale para coisa rara.

3. **Qual curva?**
   - Entrando ou saindo da tela: **ease-out** forte.
   - Mudando de lugar na tela: **ease-in-out**.
   - Cor e hover: `ease`.
   - Movimento contínuo (barra de progresso, letreiro): `linear`.
   - **Nunca `ease-in`** em interface: começa devagar justo quando o olho está olhando.

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
```

4. **Quanto tempo?**

| Elemento | Duração |
|---|---|
| Toque em botão | 100–160ms |
| Tooltip, popover pequeno | 125–200ms |
| Dropdown, select | 150–250ms |
| Modal, gaveta, aviso | 200–400ms (máx. 500ms) |
| Entrada do hero / momento raro | até 600–800ms no total, escalonado |

Saída mais curta que a entrada (ex.: entra em 250ms, sai em 180ms).

## Regras de construção

- Anime **só `transform` e `opacity`** (rodam na GPU). `width`, `height`, `top`, `left`, `margin` e `padding` recalculam o layout a cada quadro. Para expandir altura, use `grid-template-rows: 0fr → 1fr` ou `interpolate-size: allow-keywords` com fallback.
- **Nunca `transition: all`**: nomeie as propriedades.
- **Nunca de `scale(0)`**: nada surge do nada. Comece em `scale(0.95)` com `opacity: 0`.
- Botão pressionado: `transform: scale(0.97)` no `:active`, 120–160ms ease-out. Botão desabilitado não afunda.
- Popover e menu nascem do ponto que os abriu (`transform-origin` no gatilho). Modal fica centralizado.
- Transição (interrompível) em vez de `@keyframes` para coisas que o usuário dispara repetidas vezes.
- Entrada de elemento com `@starting-style` em vez de JavaScript para "montar".
- Escalonamento (stagger) de 30–80ms entre itens, com atrasos não uniformes; nunca bloqueia a interação.
- Desfoque leve (`filter: blur(2px)`) disfarça uma troca de conteúdo que parece "dois objetos se cruzando". Até 20px, nunca mais.
- `will-change` só durante a animação, em poucos elementos.
- Página carregando não toca animação de tudo: **uma** entrada orquestrada (o hero) vale mais que cada seção subindo com fade.

## Rolagem

- Revelar ao rolar: no máximo um tipo de revelação na página, sutil (opacidade + 8–16px de deslocamento), uma vez só (`once`), e **visível por padrão** (o estado escondido só existe quando o JavaScript carregou, via classe `.js` no `html`).
- Prefira `animation-timeline: view()` com fallback a bibliotecas pesadas.
- Nada de parallax em texto, nem rolagem sequestrada (scroll-jacking) em site de negócio.

## Acessibilidade de movimento

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Reduzir não é zerar tudo: transições de cor e opacidade que ajudam a entender o estado podem ficar; deslocamentos e escalas saem.

## Hover

Hover só dentro de `@media (hover: hover) and (pointer: fine)`. No celular, o `:hover` fica "preso" depois do toque. O feedback de toque vem do `:active`.

## Checklist de revisão (formato antes / depois / por quê)

| Antes | Depois | Por quê |
|---|---|---|
| `transition: all 300ms` | `transition: transform 200ms var(--ease-out)` | Propriedade explícita |
| `transform: scale(0)` | `transform: scale(0.95); opacity: 0` | Nada surge do nada |
| `ease-in` no dropdown | `ease-out` forte | Resposta imediata |
| Botão sem `:active` | `scale(0.97)` no `:active` | Toque precisa de resposta |
| Popover com origem no centro | origem no gatilho | Continuidade espacial |
| Seção inteira com fade-up | uma entrada no hero | Movimento com propósito |
| Hover sem media query | dentro de `(hover: hover)` | Hover preso no celular |
| Animação sem reduced-motion | bloco `prefers-reduced-motion` | Enjoo de movimento |
