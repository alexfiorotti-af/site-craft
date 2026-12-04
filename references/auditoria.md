# Auditoria e gate

## Verbo auditar

Só relatório. Nenhum arquivo é editado.

1. Rode `node <skill>/scripts/lint.mjs <pasta-ou-arquivo> --json` e guarde o resultado.
2. Tire prints em 1440x900 e 390x844 (e 320 para quebra lateral). Se não houver navegador, diga que a revisão visual ficou de fora.
3. Passe a revisão visual de `anti-slop.md` § Revisão.
4. Confira as fundações (`10-fundacoes.md` § Arquivos) e a conversão (`11-conversao.md` § Checklist) quando for site de negócio.
5. Entregue o relatório no formato abaixo.

### Formato do relatório

**Resumo**: uma frase com o estado geral e as 3 correções que mais mudam o resultado.

**Cobertura**

| Área | O que foi olhado | Resultado |
|---|---|---|
| Código (lint) | N arquivos | X FAIL · Y WARN |
| Visual | 1440 / 390 / 320 | n achados |
| Acessibilidade | teclado, contraste, formulário | n achados |
| Fundações | head, OG, 404, robots, sitemap | n faltando |
| Conversão | canais, formulário, eventos | n achados |

**Achados**, do mais grave ao menos grave:

| Gravidade | Onde | Antes | Depois | Por quê |
|---|---|---|---|---|
| ALTA | `index.html:42` | `<div onclick>` | `<button type="button">` | Inacessível por teclado |

Gravidade:
- **ALTA**: impede uso, engana, quebra no celular, inacessível, perde conversão.
- **MÉDIA**: problema visível de usabilidade ou consistência.
- **BAIXA**: acabamento isolado.

Modo rápido: só ALTA e MÉDIA, no máximo 5 achados. Completo: até 15.

## O gate (antes de entregar qualquer build)

1. **Lint**: `node <skill>/scripts/lint.mjs <saida>` até zero FAIL. Com `--etapa hero` durante a construção do hero.
2. **Ignorar com motivo**: um WARN que não se aplica é marcado no próprio arquivo:
   - HTML: `<!-- site-craft: ignorar SC35 o hero usa 100vh só como fallback antes do svh -->`
   - CSS: `/* site-craft: ignorar SC46 branco puro é a cor oficial do manual da marca */`
   O motivo precisa ter pelo menos 12 caracteres. Mais de 5 ignorados vira FAIL (SC99).
3. **Olhar**: prints 1440x900 e 390x844 num lote só; corrigir tudo o que se vê; olhar de novo uma vez.
4. **Revisão visual** de `anti-slop.md`.
5. **Rodadas**: no máximo 3 voltas de correção. O que sobrar vai para o relatório final. Um "passou" falso é pior que um FAIL declarado.

## Como tirar prints

Com Node e Playwright disponíveis:

```js
// prints.mjs  —  node prints.mjs http://localhost:5173/  (ou file:///caminho/index.html)
import { chromium } from 'playwright';
const url = process.argv[2];
const browser = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844], [320, 700]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `print-${w}.png`, fullPage: true });
  const largura = await page.evaluate(() => document.documentElement.scrollWidth);
  if (largura > w) console.log(`ROLAGEM LATERAL em ${w}px: conteúdo com ${largura}px`);
  await page.close();
}
await browser.close();
```

Sem Playwright: navegador com controle (Chrome), artifact publicado, ou peça ao usuário prints do celular.
