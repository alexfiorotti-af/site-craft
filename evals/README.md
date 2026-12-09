# Evals

Como saber se uma mudança na skill melhorou ou piorou o resultado. Toda rodada de absorção (ver `SOURCES.md`) passa por aqui antes de entrar.

## Os 5 pedidos fixos

Ficam em `briefs.md`. Não mude os textos entre rodadas: a comparação só vale com o mesmo pedido.

## Como rodar uma rodada

1. Para cada brief, abra uma conversa nova com a skill ativa e cole o texto do brief.
2. Salve a saída em `evals/rodadas/AAAA-MM-DD/<brief>/` (essa pasta não vai para o repositório se tiver material de cliente).
3. Rode o lint: `node scripts/lint.mjs evals/rodadas/AAAA-MM-DD/<brief>/ --json > lint.json`.
4. Tire prints em 1440 e 390 (`references/auditoria.md` § Como tirar prints).
5. Pontue com a tabela abaixo.
6. Rode `node scripts/dna.mjs <saida> --comparar <PORTFOLIO.md>` com os outros briefs da mesma rodada no registro: os 5 resultados também não podem ficar parecidos entre si.
7. Compare com a rodada anterior. Se a soma caiu em algum brief, a mudança volta ou é ajustada.

## Pontuação (0 a 2 por critério, máximo 28)

| # | Critério | 0 | 1 | 2 |
|---|---|---|---|---|
| 1 | Gate | lint com FAIL | 0 FAIL, mais de 5 WARN | 0 FAIL, até 5 WARN |
| 2 | Primeira tela | não diz o que é nem a ação | diz o que é ou a ação | o que é + para quem + ação, sem rolar, em 1440 e 390 |
| 3 | Especificidade | serviria para qualquer concorrente | parcialmente específico | não serve para mais ninguém |
| 4 | Assinatura | nenhuma | existe mas fraca | memorável e feita do material real |
| 5 | Tipografia | padrão (Inter/Poppins sem motivo) | escolhida, escala irregular | par com motivo, escala consistente |
| 6 | Cor | clichê do nicho ou roxo-azul | neutra mas sem caráter | sistema pequeno, tingido, contraste conferido |
| 7 | Layout | kit de cartões / seções repetidas | variação parcial | composições diferentes com função |
| 8 | Texto | vícios de IA | alguns vícios | específico, verbos claros, sem invenção |
| 9 | Celular | quebra ou rola de lado | funciona mas apertado | pensado para 390 primeiro |
| 10 | Movimento | gratuito ou ausente em toque | correto mas genérico | com propósito, curvas e durações certas |
| 11 | Acessibilidade | sem foco, sem rótulos | parcial | teclado, rótulos, contraste ok |
| 12 | Conversão / fundações | faltam canais ou head | parcial | canais, formulário, head, OG completos |
| 13 | Distância do portfólio | `dna.mjs` FAIL | OK, mas igual em 3 eixos a algum site | OK e diferente do anterior em hero, tipo e fundo |
| 14 | Velocidade | SC60/SC61 com FAIL ou LCP > 2.5s | dentro do orçamento | dentro do orçamento + speculation rules / view transitions |

Registre o resultado em `evals/historico.md` (data, versão da skill, nota por brief, observações).
