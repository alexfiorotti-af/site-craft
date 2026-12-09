---
name: site-craft
description: "Base para criar, redesenhar, auditar ou polir sites e páginas (landing, institucional, negócio local, portfólio, produto) com design profissional e sem cara de IA. Usar em todo site novo; em site existente, só quando pedirem revisão."
---

# site-craft

Skill pivô para construção de sites. Junta num fluxo só o que funciona nas melhores skills de UI/UX abertas (ver `SOURCES.md`) e corta o resto. O objetivo é sempre o mesmo: um site que parece **feito para aquele cliente**, que diz claramente o que vende, que funciona no celular primeiro e que passa num gate de qualidade antes de ser entregue.

Este arquivo é o roteador. O conhecimento pesado mora em `references/` e só é lido quando a tarefa pede. Não leia tudo de uma vez.

## Ordem de autoridade

Quando duas fontes discordarem, vence a primeira desta lista:

1. O que o usuário pediu nesta conversa, com as palavras dele.
2. O `DESIGN.md` do projeto (memória de design; modelo em `templates/DESIGN.md`).
3. Uma camada de marca carregada por cima (ex.: um skill de marca do estúdio/cliente).
4. O **Piso** abaixo.
5. As referências desta skill.

O Piso só cede ao item 1 quando o usuário pede explicitamente aquela exceção, e a exceção fica registrada no `DESIGN.md`.

## Verbos

| Pedido | Verbo | O que faz |
|---|---|---|
| "cria um site/página/landing" | **criar** | Fluxo completo abaixo |
| "revisa", "audita", "o que tem de errado" | **auditar** | Só relatório, nenhuma edição. Ler `references/auditoria.md` |
| "refaz", "redesenha", "moderniza" | **redesenhar** | Mantém conteúdo, rotas e integrações; troca sistema e layout. Ler `references/redesign.md` |
| "pega o estilo de X", "faz parecido com esse site" | **estudar** | Extrai o DNA (estrutura, tipo, cor, ritmo) para um `DESIGN.md`, sem copiar marca nem texto. Ler `references/redesign.md` § Estudar |
| "dá um polimento", "tá com cara de amador" | **polir** | Passada de acabamento sem mudar a estrutura. Ler `references/06-acabamento.md` e `references/05-motion.md` |
| "rápido", "rascunho", "protótipo" | **criar --rápido** | Pula a Escolha e a revisão visual; o Piso e o lint continuam valendo |

Site que já existe **não** é redesenhado por conta própria: qualquer outra mudança nele é feita do jeito que foi pedido, dentro do sistema que o projeto já tem.

## Fluxo de criação

### 0. Ler antes de perguntar

Procure, nesta ordem: `DESIGN.md` na raiz (se existir, ele manda e o passo 3 vira só confirmação); arquivos de marca do cliente (logo, cores, fontes, manual); o que o projeto já usa (`package.json`, config do Tailwind, `:root`, fontes carregadas); fotos e materiais na pasta; e o **registro de portfólio** do estúdio (`PORTFOLIO.md`, onde a camada de marca indicar), com o DNA dos últimos sites. Anote o que encontrou em uma linha antes de seguir.

### 1. Brief em uma mensagem

Se o pedido não responde, pergunte **uma vez, numa mensagem só**:

1. **Material**: o que a página pode mostrar de verdade? Fotos do lugar/equipe/trabalho, prints do produto, números reais, depoimentos com nome, logos de clientes autorizados.
2. **Público e mercado**: quem visita e em que idioma (site para os EUA é 100% inglês americano; para o Brasil, português do Brasil).
3. **A ação**: o que o visitante deve fazer (ligar, chamar no WhatsApp, agendar, comprar, pedir orçamento, se inscrever).
4. **Tom**: três palavras de sensação.

Campo não respondido é inferido e declarado numa linha no topo da resposta. **Fato nunca é inferido**: número, depoimento, prêmio ou logo que ninguém deu não aparece. Foto que não veio vira um espaço reservado nomeado, não uma imagem inventada. Em execução sem ninguém para responder (agendada, em lote), não pergunte: infira e declare.

### 2. Forma

Leia `references/01-direcao.md` e a linha do nicho em `data/nichos.md`. Decida:

- **Modo da página**: Convencer (landing, institucional, vendas), Operar (painel, app, configurações), Ler (blog, documentação, guia) ou Mostrar (portfólio, galeria). O modo define quanto de expressão cabe.
- **O trabalho do visitante** e onde a ação mora (nav, hero, repetida depois das seções que a justificam).
- **Seções** na ordem do nicho, não numa ordem padrão (`references/04-layout.md`).
- **Assinatura**: a única coisa que o visitante vai lembrar, feita com o material mais forte que o cliente tem. Aparece na primeira tela.
- **Lista de clichês do nicho** que ficam proibidos neste projeto.
- **Distância**: leia `references/12-variacao.md`. O site novo difere dos últimos 5 do portfólio em pelo menos 3 de 6 eixos (hero, tipografia, fundo, mecânica de destaque, ritmo, assinatura); hero e família de títulos nunca repetem o site anterior. Em negócio local, olhe 3 a 5 concorrentes da cidade e fuja do padrão deles.

### 3. Direção visual

Leia `references/02-tipografia.md` e `references/03-cor.md`. Defina um mini sistema e escreva no `DESIGN.md` do projeto (copie `templates/DESIGN.md`):

- 4 a 6 cores nomeadas (fundo tingido, tinta, tinta suave, linha, um acento, um estado de alerta);
- 1 ou 2 famílias tipográficas com papéis claros (`data/fontes.md`);
- escala de espaço (base 4px), raios por nível, sombras só no que flutua;
- os 3 ajustes: **variação** de layout (1 a 10), **intensidade de movimento** (1 a 10) e **densidade** (1 a 10), com o valor escolhido e o porquê. **Pelo menos um ajuste fica num extremo (≤ 2 ou ≥ 8)**: tudo no meio é a receita do site igual aos outros.

Gere **três rotas realmente diferentes** (`references/12-variacao.md` § 6) e escolha uma: com o usuário presente, mostre as três; sem ninguém, fique com a mais distante do portfólio que ainda serve ao nicho. Antes de codar, revise o plano: se alguma parte sairia igual para qualquer outro cliente do mesmo nicho, troque essa parte e diga o que mudou. Mostre o plano (bloco **Escolhas**, abaixo) e siga; não espere aprovação, a menos que o usuário tenha pedido para aprovar antes.

### 4. Construção

- Comece de `templates/tokens.css` e `templates/base.css`. Toda cor e toda fonte passam por token no `:root`.
- **Hero primeiro**: nav + hero, rode o lint com `--etapa hero`, corrija, depois o resto da página.
- **Uma ideia por tela.** Hero: título de até 8 palavras, uma frase de apoio de até 20, uma ou duas ações. Título, frase e ação principal visíveis em 1280x800 e em 390x844 sem rolar.
- **Mostre, não descreva**: a foto real, o print real, o produto funcionando. Ícone genérico em cartão não substitui prova.
- Componentes interativos com os estados completos (`references/06-acabamento.md` § Estados).
- Movimento com propósito, só `transform` e `opacity` (`references/05-motion.md`). Recursos nativos atuais (View Transitions, Speculation Rules, animação por rolagem, `@container`) e o orçamento de peso em `references/13-tecnicas-atuais.md`.
- Celular primeiro: base de `references/07-mobile.md` desde o primeiro componente.
- Texto escrito para o visitante, sem os vícios de IA de `references/09-texto.md`.
- Cabeça do documento, SEO técnico, 404, favicon, imagem de compartilhamento: `references/10-fundacoes.md`.
- Negócio local: formulário, WhatsApp, eventos de conversão e pixel em `references/11-conversao.md`.
- Para SEO/GEO de conteúdo e schema completo, use a skill de SEO do projeto (ex.: `seo-geo-elevenskill`) depois do build.

### 5. Gate

Nada é entregue sem passar por aqui (detalhes em `references/auditoria.md`):

1. `node <pasta-da-skill>/scripts/lint.mjs <arquivo-ou-pasta>` até **zero FAIL**. Cada WARN é corrigido ou ignorado com motivo registrado (`<!-- site-craft: ignorar SC35 motivo de verdade -->`). Mais de 5 ignorados é sinal de que o código precisa mudar, não o lint.
2. `node <pasta-da-skill>/scripts/dna.mjs <build> --comparar <PORTFOLIO.md>`: se a distância para algum dos últimos 5 sites ficar abaixo do mínimo, volte ao passo 3 e troque eixos.
3. Olhar renderizado em **1440x900** e **390x844** (print com Playwright, navegador ou artifact), num lote só: corrija tudo o que um olhar mostra antes de olhar de novo.
4. Checklist visual de `references/anti-slop.md` § Revisão (o que o lint não enxerga).
5. No máximo **3 rodadas** de correção. Se ainda sobrar FAIL, ele vai para o relatório, nunca escondido.

### 6. Fechamento

- Atualize o `DESIGN.md` com as decisões novas (ele é a memória para a próxima página do mesmo site).
- Acrescente a linha do site ao `PORTFOLIO.md` do estúdio (`dna.mjs --linha` gera a linha pronta).
- Liste os espaços reservados: onde fica, tamanho, o que deve entrar ali. Diga qual material novo mais melhoraria a página.
- Lembre do versionamento: commit com mensagem clara e push (e avise quando o push publica em produção, ex.: Vercel).

## O Piso

Vale para toda saída, mesmo no modo rápido. O lint verifica os itens marcados com o código.

1. Toda cor e toda `font-family` vêm de token declarado no `:root`. (SC47, SC40)
2. Nunca `transition: all`; nunca animar `width`, `height`, `top`, `left`, `margin` ou `padding`. (SC30, SC31)
3. Todo movimento tem alternativa em `prefers-reduced-motion`; conteúdo visível mesmo sem JavaScript. (SC32)
4. Todo elemento interativo tem `:focus-visible` que aparece na hora; nunca `outline: none` sem substituto. (SC33, SC52)
5. `<html lang>`, `<title>`, viewport sem bloquear zoom, um único `<h1>`. (SC01, SC02, SC03, SC08)
6. Toda imagem tem `alt` (vazio se decorativa) e dimensões; todo campo tem rótulo; botão só de ícone tem `aria-label`. (SC09, SC10, SC12, SC13)
7. Contraste mínimo 4.5:1 no texto e 3:1 em ícones e bordas de controle, calculado, não no olho.
8. Área de toque mínima de 44x44px; campos de formulário com fonte de 16px ou mais. (SC42)
9. Sem números, depoimentos, logos ou avaliações inventados; sem avatar de banco de rostos falsos. (SC21)
10. Sem palavra em itálico ou colorida dentro de título; sem texto com degradê; sem degradê roxo-azul; sem emoji como ícone. (SC15, SC39, SC38, SC14)
11. Sem rótulo em CAIXA ALTA espaçada acima de título (eyebrow), sem numeração 01/02/03 que não seja sequência real, sem seta colada no texto do botão. (SC41, SC18, SC17)
12. Sem cartão dentro de cartão e sem o mesmo raio em superfícies aninhadas (raio externo = interno + padding).
13. Container com largura máxima e centralizado: em 1920px crescem as margens, não a linha de texto (máx. ~75 caracteres por linha).
14. Sem rolagem lateral em 320px; `overflow-x: clip` em vez de `hidden`. (SC36, SC37)
15. Sem resíduo: lorem ipsum, "[Nome da empresa]", texto de exemplo, ano de copyright velho. (SC19, SC22)

## Bloco Escolhas

Mostrado uma vez, depois do passo 3, para o usuário poder redirecionar cedo:

```markdown
**site-craft · Escolhas**
- **Nicho e modo** · clínica odontológica · Convencer · trabalho: agendar avaliação (nav, hero e depois dos tratamentos)
- **Assinatura** · antes/depois reais do consultório, grandes, na primeira dobra
- **Seções** · Hero · Tratamentos · Antes e depois · Quem atende · Como chegar · Agendar
- **Sistema** · fundo marfim frio, tinta grafite azulada, acento verde-água · Fraunces (títulos) + Inter Tight (texto)
- **Ajustes** · variação 7 · movimento 3 · densidade 2
- **Distância** · hero antes/depois (último site: dividido) · títulos em grotesca condensada (último: serifa) · fundo claro frio (últimos 3: creme) · destaque: comparador arrastável
- **Clichês evitados** · dente sorridente em ícone, azul-hospital, banco de imagem de sorriso perfeito
- **Material** · real: fotos do consultório, endereço, convênios · espaços reservados: 2 (fotos da equipe) · ausente: avaliações
- **Gate** · roda depois do build
```

Ao final, atualize a última linha: `Gate · 0 FAIL · 2 WARN ignorados (SC35 hero em svh já) · revisão visual 1440/390 ok`.

## Mapa das referências

| Arquivo | Ler quando |
|---|---|
| `references/01-direcao.md` | Todo site novo: modo, trabalho do visitante, assinatura, ajustes, nicho |
| `references/02-tipografia.md` | Escolher fontes, escala, ritmo de texto |
| `references/03-cor.md` | Montar paleta, modo escuro, contraste |
| `references/04-layout.md` | Estruturas de página, seções por nicho, grid, hero |
| `references/05-motion.md` | Qualquer animação, transição ou estado animado |
| `references/06-acabamento.md` | Polimento, estados de componente, ícones, superfícies |
| `references/07-mobile.md` | Todo site (base obrigatória) e bugs de celular |
| `references/08-acessibilidade.md` | Formulários, navegação por teclado, leitores de tela |
| `references/09-texto.md` | Escrever títulos, CTAs, microtexto, erros |
| `references/10-fundacoes.md` | `<head>`, SEO técnico, OG, 404, favicon, performance, deploy |
| `references/11-conversao.md` | Negócio local: contato, WhatsApp, formulário, eventos, pixel |
| `references/12-variacao.md` | Todo site novo: distância do portfólio, arquétipos de hero, estratégias de tipo, fundos, mecânicas, três rotas |
| `references/13-tecnicas-atuais.md` | Recursos nativos atuais, orçamento de peso, velocidade |
| `references/anti-slop.md` | Antes de entregar; lista do que denuncia site gerado |
| `references/auditoria.md` | Verbo auditar e o gate |
| `references/redesign.md` | Verbos redesenhar e estudar |
| `data/nichos.md` | Tabela de nichos: seções, ação, prova, clichês, direção |
| `data/fontes.md` | Pares de fontes curados por sensação |
| `templates/DESIGN.md` | Memória de design de cada projeto |
| `templates/tokens.css`, `templates/base.css` | Ponto de partida de todo build |
| `templates/PORTFOLIO.md` | Registro do DNA dos sites do estúdio |
| `scripts/dna.mjs` | Extrai o DNA de um build e mede a distância do portfólio |

## Camadas de marca

Esta skill é neutra. Uma agência ou um produto pode ter uma camada própria (cores, voz, padrões de navegação) que é carregada **por cima** dela. A camada muda a aparência; o fluxo, o Piso e o gate continuam desta skill.
