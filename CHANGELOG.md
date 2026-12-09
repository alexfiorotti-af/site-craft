# Changelog

## 1.1.0 · 2026-12-08

Anti-mesmice e velocidade.

- `references/12-variacao.md`: regra da distância do portfólio (3 de 6 eixos diferentes dos últimos 5 sites; hero e fonte de títulos nunca repetem o anterior), 12 arquétipos de hero, 7 estratégias tipográficas, 6 famílias de fundo, mecânicas de destaque, três rotas antes de construir, diferenciação contra concorrentes locais.
- `references/13-tecnicas-atuais.md`: orçamento de peso, Speculation Rules, View Transitions entre páginas, animação por rolagem nativa, sequência de quadros, CSS moderno.
- `scripts/dna.mjs`: extrai o DNA de um build (hero, fontes, fundo, tom do hero, mecânicas, seções) e mede a distância para o `PORTFOLIO.md`; sai com 1 se estiver perto demais.
- `templates/PORTFOLIO.md` e seção "DNA e distância" no `templates/DESIGN.md`.
- Ajustes: pelo menos um num extremo (≤ 2 ou ≥ 8); não repetir o trio do site anterior.
- Fontes: rodízio da família de títulos e 8 pares liderados por sem serifa.
- `data/nichos.md`: a coluna Direção passa a ser uma rota entre várias.
- Lint: SC60 (orçamento de peso) e SC61 (imagem do hero com lazy / sem prioridade). 48 regras.
- `templates/base.css`: `@view-transition` e `.sec-lazy` com `content-visibility`.
- Evals: critérios 13 (distância) e 14 (velocidade), máximo 28.

## 1.0.0 · 2026-12-04

Primeira versão.

- Roteador `SKILL.md` com 5 verbos (criar, auditar, redesenhar, estudar, polir), fluxo de 6 passos, Piso de 15 regras e bloco Escolhas.
- 14 referências em `references/` (direção, tipografia, cor, layout, movimento, acabamento, celular, acessibilidade, texto, fundações, conversão, anti-slop, auditoria, redesign).
- Dados próprios: `data/nichos.md` (19 nichos com seções, prova, clichês e direção) e `data/fontes.md` (20 pares com licença aberta).
- Templates: `DESIGN.md` (memória de design por projeto), `tokens.css`, `base.css`.
- Gate `scripts/lint.mjs`: 46 regras SC, sem dependências, HTML/CSS/JSX/Tailwind, dispensas com motivo, saída em texto ou JSON.
- `evals/`: 5 briefs fixos, pontuação de 24 pontos, páginas de teste do lint.
- Rodada 1 de absorção registrada em `SOURCES.md`.
