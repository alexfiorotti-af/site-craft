# SOURCES · livro-razão de absorção

A site-craft não instala skills de terceiros: ela **lê**, **escolhe** e **reescreve** o que for útil, com crédito (`NOTICE.md`). Este arquivo registra o que foi lido, em qual versão, o que entrou e o que ficou de fora, com o motivo. Assim cada nova rodada só olha o que mudou.

## Ritual de atualização (mensal, ou quando sair novidade grande)

1. Para cada fonte, ver os commits desde o **último commit lido** (`git log <hash>..HEAD` num clone raso com profundidade suficiente).
2. Classificar cada item novo: **já coberto** · **novo e útil** · **conflita** · **irrelevante**.
3. Reescrever só os itens "novo e útil", com palavras próprias, no arquivo de referência certo. Nada de colar texto.
4. Rodar os evals (`evals/README.md`). Se a nota caiu, a mudança volta.
5. Atualizar esta tabela (hash, absorvido, rejeitado), o `CHANGELOG.md`, e fazer commit + push.

Uma fonte nova só entra se tiver licença permissiva (MIT, Apache-2.0, BSD, CC-BY). Repositório sem licença: só como referência de ideia, citado aqui, sem trecho reescrito.

## Fontes

| Fonte | Licença | Último commit lido | Data |
|---|---|---|---|
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | `c709980` | 2026-12-04 |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | MIT | `952435f` | 2026-12-04 |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT | `6bebbb9` | 2026-12-04 |
| [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | MIT | `04977e1` | 2026-12-04 |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | MIT | `dd50aa8` | 2026-12-04 |
| [ibelick/ui-skills](https://github.com/ibelick/ui-skills) | MIT | `c8a75ac` | 2026-12-04 |
| [jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) | MIT | `7e2fab5` | 2026-12-04 |
| [kylezantos/design-motion-principles](https://github.com/kylezantos/design-motion-principles) | MIT | `4a9ca87` | 2026-12-04 |
| [Dammyjay93/interface-design](https://github.com/Dammyjay93/interface-design) | MIT | `2f9be32` | 2026-12-04 |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) (emil-design-eng, mobile-native) | MIT | cópia adaptada de out/2026 | 2026-12-04 |
| [anthropics/skills](https://github.com/anthropics/skills) (frontend-design) | Apache-2.0 | versão pública de 2026-12 | 2026-12-04 |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) (web-design-guidelines) | sem arquivo de licença | — | só referência |
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) (frontend-design, playground) | Apache-2.0 | `97d4867` | 2026-12-08 |
| [inematds/skill-design](https://github.com/inematds/skill-design) (curso-catálogo de 16 skills de páginas) | MIT | `15bc060` | 2026-12-08 |
| [tiagopgr/skills-ia](https://github.com/tiagopgr/skills-ia) (biblioteca de prompts) | MIT só declarado no README, sem arquivo | `1983bef` | só referência de ideia |

## Rodada 1 · 2026-12-04 (v1.0.0)

### Absorvido

| De | O quê | Onde entrou |
|---|---|---|
| impeccable | modos da página por tela (persuadir/operar/ler/experiência) → Convencer/Operar/Ler/Mostrar | `01-direcao.md` §1 |
| impeccable | verbos de refino (polish, distill, harden…) → verbos criar/auditar/redesenhar/estudar/polir | `SKILL.md` |
| impeccable | "a brief vence o gosto"; refino preserva, redesign substitui | `SKILL.md` ordem de autoridade, `redesign.md` |
| impeccable | lista de fundações de produto (404, ícones, OG, páginas legais, cabeçalhos de segurança, infra no repo) | `10-fundacoes.md` |
| hallmark | o Piso inegociável + reflexos com dispensa registrada | `SKILL.md` Piso, `auditoria.md` |
| hallmark | perguntar uma vez (material, público, ação, tom) e nunca inferir fatos | `SKILL.md` passo 1 |
| hallmark | inventário real / imagens / ausente; assinatura na primeira tela | `01-direcao.md` §3–4 |
| hallmark | anatomia por trabalho do visitante (onde a ação mora, como termina) | `01-direcao.md` §2, `data/nichos.md` |
| hallmark | hero primeiro com lint de etapa; bloco de escolhas; rodadas limitadas | `SKILL.md` passos 4–5 |
| hallmark | ideia de linter executável com códigos e dispensas | `scripts/lint.mjs` (código próprio) |
| taste-skill | "o tipo de negócio decide tudo"; plano de página por tipo | `data/nichos.md` |
| taste-skill | três ajustes (variação, movimento, densidade) | `01-direcao.md` §5 |
| taste-skill | vícios de texto de segunda geração (contraste batido, negações, números redondos, depoimentos perfeitos) | `09-texto.md` |
| taste-skill | gate com rodadas máximas e dispensas com motivo e teto | `auditoria.md` |
| ui-ux-pro-max | dados por categoria de produto (padrão de página, paleta, par de fontes) → tabela própria por nicho da AF | `data/nichos.md`, `data/fontes.md` |
| make-interfaces-feel-better | raio concêntrico, alinhamento óptico, sombra x borda, tabular-nums, text-wrap, área de toque, ícone por estado | `06-acabamento.md` |
| design-motion-principles | revisão de movimento por frequência e propósito, formato antes/depois | `05-motion.md` |
| interface-design | memória de decisões por projeto (system.md) → `DESIGN.md` com tabela de decisões | `templates/DESIGN.md` |
| ibelick/ui-skills | roteador que escolhe o menor conjunto de referências; correções de metadata e acessibilidade | `SKILL.md` mapa, `08`, `10` |
| awesome-design-md | DESIGN.md como contrato de design; coleção como biblioteca de estudo | `templates/DESIGN.md`, `redesign.md` |
| emil-design-eng | curvas, durações, scale no press, origem de popover, @starting-style, reduced-motion | `05-motion.md`, `templates/` |
| mobile-native | base de celular e tabela de sintomas | `07-mobile.md`, `templates/base.css` |
| frontend-design | plano antes de codar e revisão contra o "padrão de qualquer um"; traços de design gerado; escrita de interface | `01-direcao.md` §6, `03-cor.md`, `09-texto.md` |

### Rejeitado

| De | O quê | Motivo |
|---|---|---|
| impeccable | hooks que rodam detector a cada edição, telemetria, modo live no navegador | risco e dependência; o lint próprio cobre o essencial |
| impeccable | 23 subcomandos | vocabulário grande demais para o uso real; 5 verbos bastam |
| hallmark | sorteio de temas por script e 50 temas prontos | sites de cliente partem da marca do cliente, não de tema sorteado |
| hallmark | carimbo obrigatório na linha 1 do CSS | burocracia sem ganho para o cliente final |
| hallmark | proibição total de travessão no texto | vira regra de texto (preferência), não FAIL |
| taste-skill | kits de efeitos WebGL, cenas, shaders, assets copiados | peso e manutenção; fora do escopo de negócio local |
| taste-skill | endereço sem número e contatos em .example | regra de demo; sites reais precisam de contato real |
| taste-skill | "uma seção por tela" rígida | bom para landing, ruim para páginas de serviço com conteúdo |
| ui-ux-pro-max | CLI em Python e base de 161 regras | dados genéricos demais; a tabela de nichos própria é mais útil |
| ui-ux-pro-max | recomendação de glassmorphism para SaaS | conflita com o anti-slop |
| vercel web-design-guidelines | buscar diretrizes de URL a cada uso | instrução mutável de fora; e sem licença para reescrever |
| interface-design | pintura sobre screenshot com gerador de imagem | depende de ferramenta que nem todo ambiente tem |

## Rodada 2 · 2026-12-08 (v1.1.0)

Motivo: os sites feitos com a v1.0 passaram no lint, mas ficaram parecidos entre si. Diagnóstico em 6 sites reais do estúdio (prints 1440/390 e `dna.mjs`): 4 de 5 heros "dividido" com título serifado, dois botões em pílula e linha de estrelas; 3 de 4 fundos claro quente; Fraunces em 2 dos últimos 4; ajustes sempre 4–5 · 3 · 4; mesma sequência de seções. A causa estava na própria skill: pontos de partida "no meio", uma única rota por nicho em `data/nichos.md`, tabela de fontes liderada por serifas e nenhuma memória entre sites.

### Absorvido

| De | O quê | Onde entrou |
|---|---|---|
| claude-plugins-official / playground | explorar opções com presets nomeados e prévia ao vivo antes de decidir | `12-variacao.md` §6 (três rotas) |
| claude-plugins-official / frontend-design | já coberto na rodada 1 (arquivo idêntico) | — |
| inematds / website-intelligence (descrito no curso) | olhar os concorrentes antes de construir e decidir com base neles | `12-variacao.md` §7 |
| inematds / 3d-animation-creator (descrito no curso) | sequência de quadros ligada à rolagem como assinatura de transformação | `13-tecnicas-atuais.md`, arquétipo "sequência de rolagem" |
| inematds / design-designer (descrito no curso) | entrevista curta → direção completa de uma vez; usar o artifact de Design para ver as rotas | `12-variacao.md` §6 |
| tiagopgr (ideia) | explorar extremos antes de recuar; anti-referências no moodboard | `12-variacao.md` §6, `DESIGN.md` DNA |
| diagnóstico próprio | regra da distância, registro de portfólio, `dna.mjs`, ajuste extremo obrigatório, rodízio de fontes, 12 arquétipos de hero, 7 estratégias tipográficas, 6 famílias de fundo, mecânicas de destaque | `12-variacao.md`, `templates/PORTFOLIO.md`, `scripts/dna.mjs` |
| pesquisa própria | Speculation Rules, View Transitions entre páginas, animação por rolagem nativa, `content-visibility`, orçamento de peso | `13-tecnicas-atuais.md`, `templates/base.css`, lint SC60/SC61 |

### Rejeitado

| De | O quê | Motivo |
|---|---|---|
| inematds / 3d-animation-creator | fundo de estrelas animado, navbar em vidro fosco, cards "boom" | efeitos de vitrine que viram o próximo clichê; só a técnica de quadros entrou |
| inematds / website-intelligence | paleta terracota + Instrument Serif como padrão do site final | exatamente o tipo de padrão fixo que gera mesmice |
| inematds / animation-designer | Framer Motion como base | peso em runtime; CSS nativo cobre o caso de site institucional |
| claude-plugins-official / playground | tema escuro fixo e abrir arquivo no navegador local | detalhe de ferramenta, não de site |
| tiagopgr | 1.161 prompts de copiar e colar | genéricos (exemplos vazios), sem arquivo de licença; nenhum texto aproveitado |

