# site-craft

**Skill open source para criar sites com design profissional e sem cara de IA.** Funciona no Claude (claude.ai e Claude Code) e em qualquer agente que leia `SKILL.md` (Codex, Cursor, Gemini CLI, OpenCode).

Em vez de instalar cinco skills de design que brigam entre si, a site-craft lê as melhores skills abertas de UI/UX, fica só com o que funciona e junta tudo num fluxo único, com um gate automático de qualidade no final.

*English summary below.*

## O que ela faz

- **5 verbos**: criar, auditar, redesenhar, estudar (extrair o estilo de uma referência) e polir.
- **Fluxo de 6 passos**: ler o projeto → brief em uma mensagem → forma (modo, trabalho do visitante, assinatura) → direção visual → construção (hero primeiro) → gate.
- **Piso de 15 regras** que nenhum site atravessa: tokens, movimento acessível, foco visível, rótulos, nada de prova inventada, nada de degradê roxo-azul…
- **Tabela de 19 nichos** (limpeza, reforma, odontologia, advocacia, arquitetura, beleza, infoproduto, SaaS…) com seções, prova, clichês a evitar e direção visual.
- **20 pares de fontes** com licença aberta, por sensação.
- **`DESIGN.md` por projeto**: a memória de design que faz a página 2 combinar com a página 1.
- **Anti-mesmice**: regra da distância entre os sites do mesmo estúdio, 12 arquétipos de hero, 7 estratégias tipográficas, registro de portfólio e o `dna.mjs`, que mede se o site novo está parecido demais com os anteriores.
- **Velocidade**: orçamento de peso, Speculation Rules, View Transitions e animação por rolagem nativa, sem biblioteca.
- **`lint.mjs`**: 48 verificações automáticas, sem dependências.

## Instalação

**Claude Code**

```bash
git clone https://github.com/alexfiorotti-af/site-craft ~/.claude/skills/site-craft
```

**claude.ai**: baixe o `.zip` da release (ou zipe a pasta) e envie em *Configurações → Capacidades → Skills*.

**Outros agentes**: copie a pasta para o diretório de skills do agente, ou aponte o agente para o `SKILL.md`.

## Uso

Peça normalmente: *"cria o site da clínica X"*, *"audita esse site"*, *"redesenha a home mantendo o conteúdo"*, *"dá um polimento nessa landing"*.

O gate pode ser rodado à mão:

```bash
node scripts/lint.mjs caminho/do/site            # texto
node scripts/lint.mjs caminho/do/site --json     # para automação / CI
node scripts/lint.mjs index.html --etapa hero    # durante a construção do hero

node scripts/dna.mjs dist                                   # DNA do site
node scripts/dna.mjs dist --comparar PORTFOLIO.md           # distância dos últimos 5 sites
node scripts/dna.mjs dist --linha --nome site --nicho x     # linha pronta para o registro
```

Sai com código 1 quando há FAIL. Para dispensar um WARN, com motivo, no próprio arquivo:

```html
<!-- site-craft: ignorar SC35 o hero usa 100vh só como fallback do svh -->
```

## Regras do lint

| Código | Nível | Verifica |
|---|---|---|
| SC01 | FAIL | `<html>` sem `lang` |
| SC02 | FAIL | viewport ausente ou bloqueando zoom |
| SC03 | FAIL/WARN | `<title>` ausente / longo |
| SC04 | WARN | meta description ausente ou fora de 70–165 |
| SC05 | WARN | Open Graph incompleto |
| SC06 | WARN | sem favicon |
| SC07 | WARN | sem theme-color |
| SC08 | FAIL | zero ou mais de um `<h1>` |
| SC09 | FAIL | imagem sem `alt` |
| SC10 | WARN | imagem sem `width`/`height` |
| SC11 | WARN | `target="_blank"` sem `rel="noopener"` |
| SC12 | FAIL | campo sem rótulo |
| SC13 | FAIL | botão/link sem texto acessível |
| SC14 | FAIL | emoji como ícone |
| SC15 | FAIL/WARN | ênfase ou cor dentro do título |
| SC16 | WARN | metadados unidos por pontos medianos |
| SC17 | WARN | seta colada no texto do botão |
| SC18 | WARN | numeração 01/02/03 decorativa |
| SC19 | FAIL | lorem ipsum, placeholders, resíduo de IA |
| SC20 | WARN | expressões gastas (PT e EN) |
| SC21 | FAIL | avatar de banco de rostos falsos |
| SC22 | WARN | ano de copyright desatualizado |
| SC23 | FAIL/WARN | vídeo autoplay sem muted/playsinline, sem poster |
| SC24 | FAIL | `div`/`span` clicável |
| SC30 | FAIL | `transition: all` (inclusive implícito) |
| SC31 | FAIL | animação de propriedade de layout |
| SC32 | FAIL | movimento sem `prefers-reduced-motion` |
| SC33 | FAIL | nenhum `:focus-visible` |
| SC34 | WARN | `:hover` fora de `(hover: hover)` |
| SC35 | WARN | `100vh` / `h-screen` |
| SC36 | WARN | `overflow-x: hidden` em html/body |
| SC37 | WARN | `100vw` |
| SC38 | FAIL | degradê roxo-azul |
| SC39 | FAIL | texto com degradê |
| SC40 | WARN | mais de 3 famílias de fonte |
| SC41 | WARN | rótulo em caixa alta espaçada (eyebrow) |
| SC42 | WARN | campo com fonte menor que 16px |
| SC43 | WARN | sem `-webkit-tap-highlight-color` |
| SC44 | FAIL | animação a partir de `scale(0)` |
| SC45 | WARN | `ease-in` em interface |
| SC46 | WARN | `#000`/`#fff` puros na base |
| SC47 | WARN | muitas cores literais fora de tokens |
| SC48 | WARN | transição acima de 600ms |
| SC49 | WARN | `will-change` fixo em excesso |
| SC51 | FAIL | `user-select: none` no body |
| SC52 | FAIL | `outline: none` sem foco visível |
| SC60 | WARN | orçamento de peso (HTML 80 KB, CSS 45 KB, JS 30 KB, fontes 2 arquivos/90 KB) |
| SC61 | FAIL/WARN | imagem do hero com `loading="lazy"` / sem `fetchpriority="high"` |
| SC98 | WARN | dispensa sem motivo |
| SC99 | FAIL | mais de 5 dispensas |

## Estrutura

```
SKILL.md            roteador: verbos, fluxo, Piso, mapa das referências
references/         conhecimento por tema, lido sob demanda
data/               nichos e pares de fontes
templates/          DESIGN.md, tokens.css, base.css
scripts/lint.mjs    o gate de qualidade
scripts/dna.mjs     o gate de distância (anti-mesmice)
evals/              briefs fixos e pontuação para medir cada mudança
SOURCES.md          livro-razão: de onde veio cada ideia, o que entrou e o que não entrou
NOTICE.md           créditos e licenças das obras estudadas
```

## Como ela evolui

Uma vez por mês (ou quando sai novidade grande nas fontes), roda-se o ritual de `SOURCES.md`: ver só o que mudou desde o último commit lido, classificar, reescrever o que é útil, rodar os evals e registrar. O que piora a nota não entra.

## Créditos

Construída a partir do estudo de claude-plugins-official (Anthropic), skill-design (INEMA), impeccable (Paul Bakaus), taste-skill (Leonxlnx), ui-ux-pro-max (Next Level Builder), hallmark (Together AI), awesome-design-md (VoltAgent), ui-skills (ibelick), make-interfaces-feel-better (Jakub Krehel), design-motion-principles (Kyle Zantos), interface-design (Damola Akinleye), skills de Emil Kowalski e frontend-design (Anthropic). Detalhes em `NOTICE.md` e `SOURCES.md`.

## Licença

MIT © 2026 Alex Fiorotti · AF Tecnologia e Marketing

---

## English summary

**site-craft** is an open-source agent skill for building websites that look designed, not generated. It distills the best open UI/UX skills (impeccable, taste-skill, hallmark, ui-ux-pro-max, Emil Kowalski's and Jakub Krehel's skills, and others) into one flow with five verbs (create, audit, redesign, study, polish), a 15-rule quality floor, a niche table for local businesses and digital products, a per-project `DESIGN.md` memory, and a dependency-free linter (`scripts/lint.mjs`, 48 checks, JSON output, exit code 1 on FAIL), and a portfolio-distance check (`scripts/dna.mjs`) that stops a studio's sites from all looking alike. Docs are in Brazilian Portuguese; the skill builds sites in whatever language the client's market needs (US sites are written in American English). Install by cloning into your agent's skills folder. MIT licensed.
