#!/usr/bin/env node
// site-craft lint — gate automático de qualidade para sites.
// Sem dependências. Node 18+.
//
// Uso:
//   node lint.mjs <arquivo-ou-pasta> [...mais] [--json] [--etapa hero] [--ano 2026]
//
// Lê .html/.htm/.css (e .jsx/.tsx/.vue/.svelte/.astro para verificações de marcação),
// aplica as regras SCxx descritas em references/anti-slop.md e sai com código 1 se houver FAIL.
//
// Ignorar um WARN com motivo (no próprio arquivo):
//   <!-- site-craft: ignorar SC35 o hero usa 100vh só como fallback do svh -->
//   /* site-craft: ignorar SC46 branco puro é a cor oficial do manual da marca */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, relative, resolve } from 'node:path';

// ---------------------------------------------------------------- argumentos
const argv = process.argv.slice(2);
const opts = { json: false, etapa: 'pagina', ano: new Date().getFullYear(), alvos: [] };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--json') opts.json = true;
  else if (a === '--etapa' || a === '--stage') opts.etapa = argv[++i] || 'pagina';
  else if (a === '--ano' || a === '--year') opts.ano = Number(argv[++i]) || opts.ano;
  else if (a === '-h' || a === '--help' || a === '--ajuda') { ajuda(); process.exit(0); }
  else opts.alvos.push(a);
}
if (!opts.alvos.length) { ajuda(); process.exit(2); }

function ajuda() {
  console.log('site-craft lint\n\nUso: node lint.mjs <arquivo-ou-pasta> [--json] [--etapa hero] [--ano AAAA]\n');
}

// ---------------------------------------------------------------- arquivos
const MARKUP = new Set(['.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte', '.astro']);
const IGNORAR_PASTAS = new Set(['node_modules', '.git', '.next', '.vercel', '.svelte-kit', '.astro', 'coverage']);
const raiz = process.cwd();
const arquivos = [];
const pesos = { css: 0, js: 0, fontes: 0, nFontes: 0 };

function coletar(p) {
  let st;
  try { st = statSync(p); } catch { console.error(`não encontrado: ${p}`); return; }
  if (st.isDirectory()) {
    for (const nome of readdirSync(p)) {
      if (IGNORAR_PASTAS.has(nome)) continue;
      coletar(join(p, nome));
    }
  } else {
    const ext = extname(p).toLowerCase();
    if (ext === '.css' || MARKUP.has(ext)) arquivos.push(resolve(p));
    if (ext === '.css') pesos.css += st.size;
    else if (ext === '.js' || ext === '.mjs') { if (!/scripts?[\/\\]|\.config\.|vite|eslint|tailwind/i.test(p)) pesos.js += st.size; }
    else if (ext === '.woff2' || ext === '.woff' || ext === '.ttf' || ext === '.otf') { pesos.fontes += st.size; pesos.nFontes++; }
  }
}
opts.alvos.forEach(coletar);

const docs = [];   // marcação
const folhas = []; // CSS (arquivos e blocos <style>)

for (const f of arquivos) {
  const texto = readFileSync(f, 'utf8');
  const ext = extname(f).toLowerCase();
  const rel = relative(raiz, f) || f;
  if (ext === '.css') folhas.push({ arquivo: rel, texto, linhaBase: 0 });
  else {
    const doc = { arquivo: rel, texto, ext, completo: /<html[\s>]|<!doctype/i.test(texto) };
    docs.push(doc);
    for (const m of texto.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
      const inicio = m.index + m[0].indexOf(m[1]);
      folhas.push({ arquivo: rel, texto: m[1], linhaBase: linhaDe(texto, inicio) - 1 });
    }
  }
}

// ---------------------------------------------------------------- utilidades
function linhaDe(texto, idx) {
  let n = 1;
  for (let i = 0; i < idx && i < texto.length; i++) if (texto.charCodeAt(i) === 10) n++;
  return n;
}
const corta = (s, n = 60) => { s = String(s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
const semTags = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
function textoVisivel(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, m => m.replace(/[^\n]/g, ' '))
    .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, m => m.replace(/[^\n]/g, ' '));
}
const attr = (tag, nome) => {
  const m = tag.match(new RegExp(`\\s${nome}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{([^}]*)\\}|([^\\s>]+))`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3] ?? m[4] ?? '') : null;
};
const temAttr = (tag, nome) => new RegExp(`\\s${nome}(\\s*=|[\\s/>])`, 'i').test(tag);
const classe = (tag) => attr(tag, 'class') ?? attr(tag, 'className') ?? '';

// ---------------------------------------------------------------- achados
const achados = [];
const jaVistos = new Set();
function relatar(codigo, nivel, arquivo, linha, msg, correcao) {
  const chave = `${codigo}|${arquivo}|${msg}`;
  if (jaVistos.has(chave)) return;
  jaVistos.add(chave);
  achados.push({ codigo, nivel, arquivo, linha, msg, correcao });
}

// ---------------------------------------------------------------- parser de CSS
function parseCss(fonte) {
  // apaga comentários preservando posições
  const t = fonte.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));
  const regras = [];
  let i = 0;
  function bloco(contexto) {
    const decls = [];
    let ini = i;
    let parenteses = 0;
    let aspas = null;
    for (; i < t.length; i++) {
      const c = t[i];
      if (aspas) { if (c === aspas && t[i - 1] !== '\\') aspas = null; continue; }
      if (c === '"' || c === "'") { aspas = c; continue; }
      if (c === '(') { parenteses++; continue; }
      if (c === ')') { parenteses = Math.max(0, parenteses - 1); continue; }
      if (parenteses) continue;
      if (c === ';') { decl(t.slice(ini, i), ini, decls); ini = i + 1; }
      else if (c === '{') {
        const prelude = t.slice(ini, i).trim();
        const linha = linhaDe(t, ini + (t.slice(ini, i).length - t.slice(ini, i).trimStart().length));
        i++;
        const filho = bloco([...contexto, prelude]);
        regras.push({ seletor: prelude, decls: filho, contexto, linha });
        ini = i + 1;
      } else if (c === '}') {
        decl(t.slice(ini, i), ini, decls);
        return decls;
      }
    }
    decl(t.slice(ini), ini, decls);
    return decls;
  }
  function decl(trecho, ini, decls) {
    const k = trecho.indexOf(':');
    if (k < 0) return;
    const prop = trecho.slice(0, k).trim().toLowerCase();
    if (!prop || /[\s{}@]/.test(prop)) return;
    const valor = trecho.slice(k + 1).trim();
    const desloc = trecho.length - trecho.trimStart().length;
    decls.push({ prop, valor, linha: linhaDe(t, ini + desloc) });
  }
  bloco([]);
  return regras;
}

const todasRegras = [];
for (const f of folhas) {
  for (const r of parseCss(f.texto)) {
    todasRegras.push({ ...r, arquivo: f.arquivo, linha: r.linha + f.linhaBase, decls: r.decls.map(d => ({ ...d, linha: d.linha + f.linhaBase })) });
  }
}
const cssTodo = folhas.map(f => f.texto).join('\n');
const marcacaoToda = docs.map(d => d.texto).join('\n');
const classesTodas = [...marcacaoToda.matchAll(/\sclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\})/g)].map(m => m[1] ?? m[2] ?? m[3] ?? '').join(' ');

// ---------------------------------------------------------------- cores
function hexParaRgb(h) {
  h = h.replace('#', '');
  if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split('').map(c => c + c).join('');
  if (h.length === 8) h = h.slice(0, 6);
  if (h.length !== 6) return null;
  return [0, 2, 4].map(k => parseInt(h.slice(k, k + 2), 16));
}
function rgbParaHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0));
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [h * 60, s, l];
}
const NOMEADAS = { purple: 300, violet: 300, indigo: 275, blueviolet: 271, mediumpurple: 260, rebeccapurple: 270, darkviolet: 282, blue: 240, royalblue: 225, dodgerblue: 210, slateblue: 248, mediumslateblue: 249, darkblue: 240, navy: 240 };
function matizes(valor) {
  const out = [];
  for (const m of valor.matchAll(/#([0-9a-f]{3,8})\b/gi)) {
    const rgb = hexParaRgb(m[0]); if (!rgb) continue;
    const [h, s, l] = rgbParaHsl(rgb); if (s > 0.3 && l > 0.15 && l < 0.85) out.push(h);
  }
  for (const m of valor.matchAll(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/gi)) {
    const [h, s, l] = rgbParaHsl([+m[1], +m[2], +m[3]]); if (s > 0.3 && l > 0.15 && l < 0.85) out.push(h);
  }
  for (const m of valor.matchAll(/hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%/gi)) if (+m[2] > 30) out.push(+m[1]);
  for (const m of valor.matchAll(/oklch\(\s*[\d.]+%?\s+([\d.]+)\s+([\d.]+)/gi)) {
    if (+m[1] > 0.08) out.push((+m[2] - 25 + 360) % 360); // aproxima matiz oklch -> hsl
  }
  for (const m of valor.matchAll(/\b([a-z]+)\b/gi)) if (NOMEADAS[m[1].toLowerCase()] !== undefined) out.push(NOMEADAS[m[1].toLowerCase()]);
  return out;
}
const roxo = h => h >= 250 && h <= 320;
const azul = h => h >= 185 && h < 245;

// ---------------------------------------------------------------- regras de CSS
const temReduzido = /prefers-reduced-motion/.test(cssTodo) || /\bmotion-(safe|reduce):/.test(classesTodas);
const temFocoVisivel = /:focus-visible/.test(cssTodo) || /\bfocus-visible:/.test(classesTodas);
const temTap = /-webkit-tap-highlight-color/.test(cssTodo);
let temMovimento = /@keyframes/.test(cssTodo) || /\b(animate-|transition)\b/.test(classesTodas);
const PROPS_LAYOUT = /^(width|height|top|left|right|bottom|inset|margin(-\w+)?|padding(-\w+)?|max-height|max-width)$/;
const PALAVRAS_TRANSICAO = new Set(['ease', 'linear', 'ease-in', 'ease-out', 'ease-in-out', 'step-start', 'step-end', 'allow-discrete', 'normal', 'initial', 'inherit', 'unset', 'revert']);
const contagem = { hover: 0, vh: 0, cor: new Map(), willChange: 0, caps: 0 };
const familias = new Map();

for (const r of todasRegras) {
  const emKeyframes = r.contexto.some(c => /^@(-\w+-)?keyframes/i.test(c));
  const emHover = r.contexto.some(c => /\(\s*hover\s*:\s*hover\s*\)/i.test(c));
  const seletor = r.seletor;
  const ehRaiz = /^(html|body|:root)(\s*,\s*(html|body|:root))*$/i.test(seletor.trim());

  for (const d of r.decls) {
    const v = d.valor.toLowerCase();

    // SC30 / SC31 / SC45 / SC48 — transições
    if (d.prop === 'transition' || d.prop === 'transition-property') {
      if (!/^none\b/.test(v)) temMovimento = true;
      for (const item of v.split(/,(?![^(]*\))/)) {
        const tokens = item.trim().split(/\s+(?![^(]*\))/).filter(Boolean);
        if (!tokens.length || tokens[0] === 'none') continue;
        const props = tokens.filter(tk => !/^[\d.]+m?s$/.test(tk) && !PALAVRAS_TRANSICAO.has(tk) && !/^(cubic-bezier|steps|linear)\(/.test(tk));
        if (props.some(p => p.startsWith('var('))) continue;
        if (d.prop === 'transition' && (tokens.includes('all') || props.length === 0)) {
          relatar('SC30', 'FAIL', r.arquivo, d.linha, `transition: all (explícito ou implícito) em ${corta(seletor, 40)}`, 'Nomeie as propriedades: transition: transform 200ms var(--ease-out)');
        } else if (d.prop === 'transition-property' && tokens.includes('all')) {
          relatar('SC30', 'FAIL', r.arquivo, d.linha, `transition-property: all em ${corta(seletor, 40)}`, 'Liste as propriedades');
        }
        for (const p of props) if (PROPS_LAYOUT.test(p)) {
          relatar('SC31', /^max-/.test(p) ? 'WARN' : 'FAIL', r.arquivo, d.linha, `transição em ${p} (${corta(seletor, 36)})`, 'Anime transform/opacity; para altura use grid-template-rows 0fr→1fr');
        }
        if (tokens.includes('ease-in')) relatar('SC45', 'WARN', r.arquivo, d.linha, `ease-in em ${corta(seletor, 40)}`, 'Use ease-out forte em interface');
        for (const tk of tokens) {
          const m = tk.match(/^([\d.]+)(m?s)$/);
          if (m) { const ms = m[2] === 's' ? +m[1] * 1000 : +m[1]; if (ms > 600) relatar('SC48', 'WARN', r.arquivo, d.linha, `transição de ${ms}ms em ${corta(seletor, 36)}`, 'Interface fica entre 120 e 400ms'); break; }
        }
      }
    }
    if (d.prop === 'transition-timing-function' && /\bease-in\b(?!-)/.test(v)) relatar('SC45', 'WARN', r.arquivo, d.linha, `ease-in em ${corta(seletor, 40)}`, 'Use ease-out forte em interface');
    if (d.prop === 'animation' || d.prop === 'animation-name') { if (!/^none\b/.test(v)) temMovimento = true; }
    if (emKeyframes && PROPS_LAYOUT.test(d.prop) && !/^max-/.test(d.prop)) {
      relatar('SC31', 'FAIL', r.arquivo, d.linha, `@keyframes anima ${d.prop}`, 'Anime transform/opacity');
    }

    // SC44 — scale(0)
    if ((d.prop === 'transform' && /scale(3d|x|y)?\(\s*0\s*[,)]/.test(v)) || (d.prop === 'scale' && /^0(\s|$)/.test(v))) {
      relatar('SC44', 'FAIL', r.arquivo, d.linha, `animação a partir de scale(0) em ${corta(seletor, 36)}`, 'Comece em scale(0.95) com opacity 0');
    }

    // SC35 — vh
    if (/(^|[^\w])100vh\b/.test(v) && /height/.test(d.prop)) {
      const temAlternativa = r.decls.some(o => o.prop === d.prop && /\d(s|d)vh\b/.test(o.valor) && o.linha > d.linha);
      if (!temAlternativa && contagem.vh++ < 5) relatar('SC35', 'WARN', r.arquivo, d.linha, `${d.prop}: 100vh em ${corta(seletor, 36)}`, '100svh no hero, 100dvh em app/gaveta');
    }

    // SC36 / SC37 — rolagem lateral
    if (ehRaiz && /^overflow(-x)?$/.test(d.prop) && /\bhidden\b/.test(v) && /^(html|body)/i.test(seletor.trim())) {
      relatar('SC36', 'WARN', r.arquivo, d.linha, `${d.prop}: hidden em ${seletor}`, 'overflow-x: clip (hidden quebra position: sticky)');
    }
    if (/^(min-)?width$/.test(d.prop) && /\b100vw\b/.test(v)) relatar('SC37', 'WARN', r.arquivo, d.linha, `${d.prop}: 100vw em ${corta(seletor, 36)}`, 'width: 100% (100vw soma a barra de rolagem)');

    // SC38 / SC39 — degradês
    if (/gradient\(/.test(v) && /^(background(-image)?|--[\w-]+|border-image|mask(-image)?)$/.test(d.prop)) {
      const hs = matizes(v);
      if (hs.some(roxo) && hs.some(azul)) relatar('SC38', 'FAIL', r.arquivo, d.linha, `degradê roxo-azul em ${corta(seletor, 40)}`, 'Um acento sólido da marca');
    }
    if (/^(-webkit-)?background-clip$/.test(d.prop) && /\btext\b/.test(v)) {
      const temDegrade = r.decls.some(o => /^background(-image)?$/.test(o.prop) && /gradient\(/i.test(o.valor));
      if (temDegrade) relatar('SC39', 'FAIL', r.arquivo, d.linha, `texto com degradê em ${corta(seletor, 40)}`, 'Cor sólida; destaque por peso ou tamanho');
    }

    // SC40 — famílias
    if (d.prop === 'font-family' || /^--font/.test(d.prop)) {
      const primeira = d.valor.split(',')[0].trim().replace(/^["']|["']$/g, '');
      const k = primeira.toLowerCase();
      if (k && !/^var\(/.test(k) && !/(fallback|^serif$|^sans-serif$|^monospace$|^system-ui$|^ui-|^-apple-system|^inherit$|^initial$|^cursive$|^fantasy$|^emoji$|^math$|^trocar)/.test(k)) {
        if (!familias.has(k)) familias.set(k, { nome: primeira, arquivo: r.arquivo, linha: d.linha });
      }
    }

    // SC41 — eyebrow em caixa alta espaçada
    if (d.prop === 'text-transform' && v === 'uppercase') {
      const ls = r.decls.find(o => o.prop === 'letter-spacing');
      if (ls) {
        const m = ls.valor.match(/^(-?[\d.]+)(em|rem|px)/);
        const espacado = m && ((m[2] === 'px' && +m[1] >= 1) || (m[2] !== 'px' && +m[1] >= 0.05));
        if (espacado && contagem.caps++ < 5) relatar('SC41', 'WARN', r.arquivo, d.linha, `rótulo em caixa alta espaçada (${corta(seletor, 36)})`, 'Fonte do texto, um passo menor, caixa normal');
      }
    }

    // SC42 — fonte pequena em campo
    if (d.prop === 'font-size' && /(^|[\s,>+~])(input|textarea|select)\b/i.test(seletor)) {
      const m = v.match(/^([\d.]+)(px|rem|em)$/);
      if (m && ((m[2] === 'px' && +m[1] < 16) || (m[2] !== 'px' && +m[1] < 1))) relatar('SC42', 'WARN', r.arquivo, d.linha, `campo com font-size ${d.valor} (${corta(seletor, 30)})`, 'Mínimo 16px para o iOS não dar zoom');
    }

    // SC46 — preto/branco puros na base
    if (ehRaiz && (/^(background(-color)?|color)$/.test(d.prop) || /^--(bg|background|ink|text|fg|foreground|surface|page)/.test(d.prop))) {
      if (/^(#000(000)?|#fff(fff)?|black|white|rgb\(\s*0[\s,]+0[\s,]+0\s*\)|rgb\(\s*255[\s,]+255[\s,]+255\s*\))$/.test(v)) {
        relatar('SC46', 'WARN', r.arquivo, d.linha, `${d.prop}: ${d.valor} em ${seletor}`, 'Neutro tingido na direção do acento');
      }
    }

    // SC47 — cores literais fora de token
    if (!d.prop.startsWith('--') && !r.contexto.some(c => /^@font-face/i.test(c)) && !/^@font-face/i.test(seletor)) {
      for (const m of d.valor.matchAll(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\([^)]*\)/gi)) {
        const antes = d.valor.slice(0, m.index);
        if (/var\([^)]*$/.test(antes)) continue; // fallback de var()
        const k = m[0].toLowerCase().replace(/\s+/g, '');
        if (!contagem.cor.has(k)) contagem.cor.set(k, { arquivo: r.arquivo, linha: d.linha });
      }
    }

    // SC49 — will-change
    if (d.prop === 'will-change' && v !== 'auto') contagem.willChange++;

    // SC51 — user-select none no body
    if (/^(html|body)$/i.test(seletor.trim()) && /user-select$/.test(d.prop) && v === 'none') {
      relatar('SC51', 'FAIL', r.arquivo, d.linha, `user-select: none em ${seletor}`, 'Só em controles; conteúdo precisa ser copiável');
    }

    // SC52 — outline none no foco
    if (/^outline$/.test(d.prop) && /^(none|0)(\s|$)/.test(v) && /:focus(?!-visible|-within)|^(\*|a|button|input|select|textarea)(\s*,|$)/i.test(seletor)) {
      if (!temFocoVisivel) relatar('SC52', 'FAIL', r.arquivo, d.linha, `outline: none sem :focus-visible no projeto (${corta(seletor, 36)})`, 'Anel de foco visível em :focus-visible');
    }
  }

  // SC34 — hover sem media query
  if (/:hover\b/.test(seletor) && !emHover) {
    contagem.hover++;
    if (contagem.hover <= 3) relatar('SC34', 'WARN', r.arquivo, r.linha, `:hover fora de (hover: hover) em ${corta(seletor, 40)}`, 'Envolva em @media (hover: hover) and (pointer: fine)');
  }
}
if (contagem.hover > 3) relatar('SC34', 'WARN', '(projeto)', 0, `mais ${contagem.hover - 3} regras :hover fora de (hover: hover)`, 'Mova todas para a media query');
if (contagem.willChange > 4) relatar('SC49', 'WARN', '(projeto)', 0, `will-change fixo em ${contagem.willChange} regras`, 'Só durante a animação, em poucos elementos');

// regras de projeto que dependem de CSS + marcação
const temInterativo = /<(a|button|input|select|textarea|summary)\b/i.test(marcacaoToda);
const escopoProjeto = folhas.length > 0 || docs.some(d => d.completo);
if (escopoProjeto && temMovimento && !temReduzido) {
  relatar('SC32', 'FAIL', '(projeto)', 0, 'há movimento e nenhum bloco prefers-reduced-motion', 'Adicione @media (prefers-reduced-motion: reduce)');
}
if (escopoProjeto && temInterativo && !temFocoVisivel) {
  relatar('SC33', 'FAIL', '(projeto)', 0, 'nenhum estilo :focus-visible', 'Anel de 2px, 3:1 de contraste, sem transição');
}
if (temInterativo && folhas.length && !temTap) {
  relatar('SC43', 'WARN', '(projeto)', 0, 'sem -webkit-tap-highlight-color', 'html { -webkit-tap-highlight-color: transparent } + :active próprio');
}

// SC60 — orçamento de peso (projeto)
if (escopoProjeto) {
  const kb = (n) => Math.round(n / 1024);
  if (pesos.css > 45 * 1024) relatar('SC60', 'WARN', '(projeto)', 0, `CSS somado com ${kb(pesos.css)} KB`, 'Até 45 KB (references/13-tecnicas-atuais.md)');
  if (pesos.js > 30 * 1024) relatar('SC60', 'WARN', '(projeto)', 0, `JavaScript somado com ${kb(pesos.js)} KB`, 'Até 30 KB em site institucional');
  if (pesos.nFontes > 2 || pesos.fontes > 90 * 1024) relatar('SC60', 'WARN', '(projeto)', 0, `${pesos.nFontes} arquivos de fonte, ${kb(pesos.fontes)} KB`, 'Até 2 arquivos variáveis com subconjunto latino, 90 KB');
}

// famílias vindas de <link> do Google Fonts
for (const m of marcacaoToda.matchAll(/fonts\.googleapis\.com\/css2?\?([^"'\s>]+)/g)) {
  for (const f of m[1].matchAll(/family=([^:&]+)/g)) {
    const nome = decodeURIComponent(f[1].replace(/\+/g, ' '));
    const k = nome.toLowerCase();
    if (!familias.has(k)) familias.set(k, { nome, arquivo: '(link de fontes)', linha: 0 });
  }
}
if (familias.size > 3) {
  const lista = [...familias.values()];
  relatar('SC40', 'WARN', lista[0].arquivo, lista[0].linha, `${familias.size} famílias de fonte: ${corta(lista.map(f => f.nome).join(', '), 70)}`, 'Uma ou duas famílias; três é o teto');
}
if (contagem.cor.size > 10) {
  const [primeira, onde] = [...contagem.cor.entries()][0];
  relatar('SC47', 'WARN', onde.arquivo, onde.linha, `${contagem.cor.size} cores literais fora de tokens (ex.: ${primeira})`, 'Declare as cores no :root e use var()');
}

// ---------------------------------------------------------------- regras de marcação
const EMOJI = /(?![©®™←-⇿•·])\p{Extended_Pictographic}/u;
const GASTAS = [
  // PT
  'revolucionári[oa]s?', 'inovador(a|es)?', 'excelência', 'soluções completas', 'de ponta', 'potencializ\\w+', 'alavanc\\w+', 'sinergia',
  'desbloquei\\w+', 'jornada', 'ecossistema', 'no mundo de hoje', 'seja bem-vindo', 'sejam bem-vindos', 'venha conhecer', 'transform(e|ar|amos) (sua|seu)',
  'mais do que um', 'eleve (sua|seu|o|a)', 'experiência única', 'qualidade e confiança',
  // EN
  'delve', 'elevate', 'unlock', 'seamless(ly)?', 'cutting-edge', 'game-changer', 'revolutioniz\\w+', 'empower\\w*', 'tapestry', 'testament to',
  'in today\'s fast-paced world', 'look no further', 'one-stop shop', 'we pride ourselves', 'unleash', 'supercharge',
];
const RX_GASTAS = new RegExp(`(?<![\\p{L}])(${GASTAS.join('|')})(?![\\p{L}])`, 'giu');
const RX_RESIDUO = /lorem ipsum|\[(nome|name|company|empresa|seu nome|your)[^\]]*\]|your company name|nome da empresa aqui|texto de exemplo|example@example\.com|via\.placeholder\.com|placehold\.co|placeholder\.com\/|\bcertainly!|as an ai\b|como uma ia\b/gi;
const RX_AVATAR = /pravatar\.cc|randomuser\.me|thispersondoesnotexist|xsgames\.co\/randomusers|fakeface|generated\.photos/gi;

for (const doc of docs) {
  const t = doc.texto;
  const vis = textoVisivel(t);
  const L = (idx) => linhaDe(t, idx);
  const ehComponente = !doc.completo;

  // cabeça do documento
  if (doc.completo) {
    const html = t.match(/<html\b[^>]*>/i);
    if (html && !temAttr(html[0], 'lang')) relatar('SC01', 'FAIL', doc.arquivo, L(html.index), '<html> sem lang', 'lang="pt-BR" ou "en-US"');
    const vp = t.match(/<meta\b[^>]*name\s*=\s*["']viewport["'][^>]*>/i);
    if (!vp) relatar('SC02', 'FAIL', doc.arquivo, 1, 'sem <meta name="viewport">', 'width=device-width, initial-scale=1, viewport-fit=cover');
    else if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(vp[0])) relatar('SC02', 'FAIL', doc.arquivo, L(vp.index), 'viewport bloqueia zoom', 'Remova maximum-scale/user-scalable; campos com 16px resolvem o zoom');
    const title = t.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    if (!title || !semTags(title[1])) relatar('SC03', 'FAIL', doc.arquivo, 1, 'sem <title>', 'Serviço + cidade | Nome');
    else if (semTags(title[1]).length > 65) relatar('SC03', 'WARN', doc.arquivo, L(title.index), `<title> com ${semTags(title[1]).length} caracteres`, 'Até ~60 caracteres');
    if (opts.etapa !== 'hero') {
      const desc = t.match(/<meta\b[^>]*name\s*=\s*["']description["'][^>]*>/i);
      if (!desc) relatar('SC04', 'WARN', doc.arquivo, 1, 'sem meta description', '120 a 160 caracteres');
      else { const n = (attr(desc[0], 'content') || '').length; if (n < 70 || n > 165) relatar('SC04', 'WARN', doc.arquivo, L(desc.index), `meta description com ${n} caracteres`, '120 a 160 caracteres'); }
      const faltaOg = ['og:title', 'og:description', 'og:image'].filter(p => !new RegExp(`property\\s*=\\s*["']${p}["']`, 'i').test(t));
      if (faltaOg.length) relatar('SC05', 'WARN', doc.arquivo, 1, `faltam ${faltaOg.join(', ')}`, 'Prévia de compartilhamento 1200x630');
      if (!/<link\b[^>]*rel\s*=\s*["'][^"']*icon[^"']*["']/i.test(t)) relatar('SC06', 'WARN', doc.arquivo, 1, 'sem favicon', 'favicon.svg + .ico + apple-touch-icon');
      if (!/name\s*=\s*["']theme-color["']/i.test(t)) relatar('SC07', 'WARN', doc.arquivo, 1, 'sem theme-color', 'Um por esquema de cor');
    }
    // SC60 — orçamento de peso (página)
    const kb = (n) => Math.round(n / 1024);
    if (Buffer.byteLength(t) > 80 * 1024) relatar('SC60', 'WARN', doc.arquivo, 1, `HTML com ${kb(Buffer.byteLength(t))} KB`, 'Até 80 KB: SVG repetido vira <use>, dados grandes saem do HTML');
    // SC61 — imagem do LCP preguiçosa
    const main = vis.search(/<main\b/i);
    const trechoMain = vis.slice(main >= 0 ? main : 0);
    const secs = [...trechoMain.matchAll(/<section\b/gi)];
    const iniHero = secs.length ? secs[0].index : -1;
    const fechaHero = iniHero >= 0 ? trechoMain.indexOf('</section>', iniHero) : -1;
    const fimHero = fechaHero > 0 ? fechaHero : (secs.length > 1 ? secs[1].index : trechoMain.length);
    const primeira = iniHero >= 0 && iniHero < 3000 ? trechoMain.slice(0, fimHero).match(/<img\b[^>]*>/i) : null;
    if (primeira) {
      const posPrimeira = (main >= 0 ? main : 0) + primeira.index;
      if (/loading\s*=\s*["']?lazy/i.test(primeira[0])) relatar('SC61', 'FAIL', doc.arquivo, L(posPrimeira), 'primeira imagem (provável LCP) com loading="lazy"', 'Tire o lazy e use fetchpriority="high"');
      else if (!/fetchpriority\s*=\s*["']?high/i.test(primeira[0]) && !/<link\b[^>]*rel\s*=\s*["']?preload[^>]*as\s*=\s*["']?image/i.test(t)) relatar('SC61', 'WARN', doc.arquivo, L(posPrimeira), 'primeira imagem sem fetchpriority="high" nem preload', 'Prioridade alta na imagem do hero');
    }
    const h1s = [...vis.matchAll(/<h1\b/gi)];
    if (h1s.length !== 1) relatar('SC08', 'FAIL', doc.arquivo, h1s[1] ? L(h1s[1].index) : 1, `${h1s.length} <h1> na página`, 'Exatamente um <h1>');
  }

  // imagens
  let semDim = 0;
  for (const m of vis.matchAll(/<img\b[^>]*>/gi)) {
    if (!temAttr(m[0], 'alt')) relatar('SC09', 'FAIL', doc.arquivo, L(m.index), `<img> sem alt (${corta(attr(m[0], 'src') || '', 40)})`, 'alt descritivo, ou alt="" se decorativa');
    if (!(temAttr(m[0], 'width') && temAttr(m[0], 'height')) && !/aspect-|fill|object-/.test(classe(m[0]))) {
      if (semDim++ < 3) relatar('SC10', 'WARN', doc.arquivo, L(m.index), `<img> sem width/height (${corta(attr(m[0], 'src') || '', 36)})`, 'Evita salto de layout (CLS)');
    }
    const src = attr(m[0], 'src') || '';
    if (RX_AVATAR.test(src)) relatar('SC21', 'FAIL', doc.arquivo, L(m.index), `avatar de banco de rostos: ${corta(src, 40)}`, 'Foto real com autorização, ou nenhuma');
    RX_AVATAR.lastIndex = 0;
  }
  if (semDim > 3) relatar('SC10', 'WARN', doc.arquivo, 0, `mais ${semDim - 3} <img> sem width/height`, 'Defina dimensões');

  // links externos
  for (const m of vis.matchAll(/<a\b[^>]*target\s*=\s*["']_blank["'][^>]*>/gi)) {
    if (!/noopener|noreferrer/i.test(attr(m[0], 'rel') || '')) relatar('SC11', 'WARN', doc.arquivo, L(m.index), 'target="_blank" sem rel="noopener"', 'rel="noopener"');
  }

  // campos sem rótulo
  const labels = [...vis.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/gi)].map(m => ({ ini: m.index, fim: m.index + m[0].length }));
  const fors = new Set([...vis.matchAll(/<label\b[^>]*\s(?:for|htmlFor)\s*=\s*["']([^"']+)["']/gi)].map(m => m[1]));
  for (const m of vis.matchAll(/<(input|select|textarea)\b[^>]*>/gi)) {
    const tipo = (attr(m[0], 'type') || '').toLowerCase();
    if (m[1].toLowerCase() === 'input' && /^(hidden|submit|button|reset|image)$/.test(tipo)) continue;
    // campo "pote de mel" anti-spam: escondido de propósito
    if ((attr(m[0], 'aria-hidden') === 'true' && attr(m[0], 'tabindex') === '-1') || /(^|\s)(hp|honeypot|ohnohoney)(\s|$)/i.test(classe(m[0]))) continue;
    const id = attr(m[0], 'id');
    const ok = (id && fors.has(id)) || temAttr(m[0], 'aria-label') || temAttr(m[0], 'aria-labelledby') || temAttr(m[0], 'title') || labels.some(l => m.index > l.ini && m.index < l.fim);
    if (!ok) relatar('SC12', 'FAIL', doc.arquivo, L(m.index), `<${m[1]}${attr(m[0], 'name') ? ` name="${attr(m[0], 'name')}"` : ''}> sem rótulo`, '<label for> visível ligado ao campo');
  }

  // botões e links sem texto acessível
  for (const m of vis.matchAll(/<(button|a)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
    const tag = `<${m[1]}${m[2]}>`;
    const interno = m[3];
    const textoInterno = semTags(interno.replace(/<img\b[^>]*alt\s*=\s*["']([^"']+)["'][^>]*>/gi, ' $1 ')).replace(/\{[^}]*\}/g, 'x');
    const acessivel = textoInterno.length > 0 || /aria-label(ledby)?\s*=/.test(tag) || temAttr(tag, 'title');
    if (!acessivel) relatar('SC13', 'FAIL', doc.arquivo, L(m.index), `<${m[1]}> sem texto acessível`, 'aria-label descrevendo a ação');
    // SC17 — seta colada
    if (/(→|->|»|›|⟶)\s*$/.test(semTags(interno))) relatar('SC17', 'WARN', doc.arquivo, L(m.index), `seta colada no texto: "${corta(semTags(interno), 40)}"`, 'Verbo claro, sem seta');
  }

  // SC14 — emoji como ícone
  let emojis = 0;
  for (const m of vis.matchAll(/<(h[1-6]|button|a|li|span|i|div)\b([^>]*)>([^<]{0,160})/gi)) {
    const texto = m[3];
    if (!EMOJI.test(texto)) continue;
    const ehIcone = /^(h[1-6]|button|a|li)$/i.test(m[1]) || /icon|emoji|badge/i.test(m[2]);
    if (ehIcone && emojis++ < 6) relatar('SC14', 'FAIL', doc.arquivo, L(m.index), `emoji como ícone: "${corta(texto, 30)}"`, 'Uma família de ícones SVG');
  }

  // SC15 — ênfase dentro de título
  for (const m of vis.matchAll(/<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const interno = m[2];
    const it = interno.match(/<(em|i)\b([^>]*)>/i);
    if (it && !/icon|fa-|lucide|material/i.test(it[2])) relatar('SC15', 'FAIL', doc.arquivo, L(m.index), `<${it[1]}> dentro de <${m[1]}>: "${corta(semTags(interno), 40)}"`, 'Título numa voz só; ênfase por quebra de linha ou tamanho');
    else if (/<span\b[^>]*(class(Name)?\s*=\s*["'][^"']*(accent|highlight|gradient|italic|text-(primary|accent|brand)|bg-clip-text)|style\s*=\s*["'][^"']*color)/i.test(interno)) {
      relatar('SC15', 'WARN', doc.arquivo, L(m.index), `palavra destacada dentro de <${m[1]}>: "${corta(semTags(interno), 40)}"`, 'Título numa voz só');
    }
  }

  // SC16 — metadados com pontos medianos
  for (const m of vis.matchAll(/>([^<]{3,200})</g)) {
    if ((m[1].match(/\s[·•]\s/g) || []).length >= 2) { relatar('SC16', 'WARN', doc.arquivo, L(m.index), `metadados unidos por pontos: "${corta(m[1], 40)}"`, 'Quebra de linha, colunas ou divisores'); break; }
  }

  // SC18 — numeração decorativa
  const numerados = [...vis.matchAll(/>\s*0[1-9]\.?\s*</g)];
  if (numerados.length >= 3) relatar('SC18', 'WARN', doc.arquivo, L(numerados[0].index), `${numerados.length} marcadores 01/02/03`, 'Só em sequência real (passo a passo)');

  // texto visível
  const visTexto = vis.replace(/<[^>]+>/g, m => m.replace(/[^\n]/g, ' '));
  for (const m of visTexto.matchAll(RX_RESIDUO)) relatar('SC19', 'FAIL', doc.arquivo, L(m.index), `resíduo de modelo: "${corta(m[0], 40)}"`, 'Conteúdo real ou espaço reservado nomeado');
  for (const m of t.matchAll(RX_RESIDUO)) {
    if (/placeholder|placehold/i.test(m[0]) && !visTexto.includes(m[0])) relatar('SC19', 'FAIL', doc.arquivo, L(m.index), `imagem de placeholder: "${corta(m[0], 40)}"`, 'Imagem real ou espaço reservado nomeado');
  }
  const vistas = new Set();
  for (const m of visTexto.matchAll(RX_GASTAS)) {
    const k = m[0].toLowerCase();
    if (vistas.has(k)) continue;
    vistas.add(k);
    relatar('SC20', 'WARN', doc.arquivo, L(m.index), `expressão gasta: "${m[0]}"`, 'Diga o que o negócio faz, com as palavras do cliente');
  }
  for (const m of t.matchAll(RX_AVATAR)) {
    if (!/<img\b[^>]*$/.test(t.slice(Math.max(0, m.index - 300), m.index))) relatar('SC21', 'FAIL', doc.arquivo, L(m.index), `avatar de banco de rostos: ${m[0]}`, 'Foto real com autorização, ou nenhuma');
  }

  // SC22 — ano do copyright
  if (opts.etapa !== 'hero') {
    for (const m of visTexto.matchAll(/(?:©|&copy;|copyright)\s*(?:(\d{4})\s*[-–]\s*)?(\d{4})/gi)) {
      if (+m[2] < opts.ano) relatar('SC22', 'WARN', doc.arquivo, L(m.index), `copyright ${m[2]}`, `Use ${opts.ano} ou o ano gerado por script`);
    }
  }

  // SC23 — vídeo
  for (const m of vis.matchAll(/<video\b[^>]*>/gi)) {
    if (temAttr(m[0], 'autoplay') || temAttr(m[0], 'autoPlay')) {
      if (!temAttr(m[0], 'muted') || !(temAttr(m[0], 'playsinline') || temAttr(m[0], 'playsInline'))) relatar('SC23', 'FAIL', doc.arquivo, L(m.index), 'vídeo autoplay sem muted/playsinline', 'autoplay muted loop playsinline + poster');
    }
    if (!temAttr(m[0], 'poster')) relatar('SC23', 'WARN', doc.arquivo, L(m.index), 'vídeo sem poster', 'Quadro de capa para carregar rápido');
  }

  // SC24 — div clicável
  for (const m of vis.matchAll(/<(div|span|li)\b[^>]*\son(click|Click)\s*=/g)) relatar('SC24', 'FAIL', doc.arquivo, L(m.index), `<${m[1]}> clicável`, '<button type="button"> ou <a href>');

  // classes utilitárias (Tailwind) equivalentes às regras de CSS
  for (const m of vis.matchAll(/\sclass(?:Name)?\s*=\s*["']([^"']*)["']/g)) {
    const c = ` ${m[1]} `;
    if (/\stransition-all\s/.test(c)) relatar('SC30', 'FAIL', doc.arquivo, L(m.index), 'classe transition-all', 'transition-transform / transition-colors');
    if (/\sscale-0\s/.test(c)) relatar('SC44', 'FAIL', doc.arquivo, L(m.index), 'classe scale-0', 'scale-95 + opacity-0');
    if (/\s(h|min-h)-screen\s/.test(c) && contagem.vh++ < 5) relatar('SC35', 'WARN', doc.arquivo, L(m.index), 'h-screen/min-h-screen (100vh)', 'min-h-svh / h-dvh');
    if (/\sbg-clip-text\s/.test(c) && /\s(bg-gradient-|bg-linear-|from-)/.test(c)) relatar('SC39', 'FAIL', doc.arquivo, L(m.index), 'texto com degradê (bg-clip-text)', 'Cor sólida');
    if (/\sfrom-(purple|violet|indigo|fuchsia)-\d/.test(c) && /\s(to|via)-(blue|sky|cyan|indigo)-\d/.test(c)) relatar('SC38', 'FAIL', doc.arquivo, L(m.index), 'degradê roxo-azul (classes)', 'Um acento sólido');
    if (/\sfrom-(blue|sky|cyan|indigo)-\d/.test(c) && /\s(to|via)-(purple|violet|fuchsia|pink)-\d/.test(c)) relatar('SC38', 'FAIL', doc.arquivo, L(m.index), 'degradê azul-roxo (classes)', 'Um acento sólido');
    if (/\suppercase\s/.test(c) && /\stracking-(wide|wider|widest|\[0?\.[1-9])/.test(c) && contagem.caps++ < 5) relatar('SC41', 'WARN', doc.arquivo, L(m.index), 'rótulo em caixa alta espaçada (classes)', 'Caixa normal, sem tracking');
  }
}

// ---------------------------------------------------------------- ignorados (waivers)
const ignorados = [];
const fontesTexto = [...docs.map(d => ({ arquivo: d.arquivo, texto: d.texto })), ...folhas.filter(f => f.linhaBase === 0)];
for (const f of fontesTexto) {
  for (const m of f.texto.matchAll(/site-craft:\s*(?:ignorar|ignore)\s+(SC\d{2})\s+([^\n*]*?)\s*(?:-->|\*\/|$)/gim)) {
    ignorados.push({ codigo: m[1].toUpperCase(), motivo: m[2].trim(), arquivo: f.arquivo, linha: linhaDe(f.texto, m.index) });
  }
}
const validos = new Map();
for (const ig of ignorados) {
  if (ig.motivo.length < 12) relatar('SC98', 'WARN', ig.arquivo, ig.linha, `ignorar ${ig.codigo} sem motivo suficiente`, 'Motivo com pelo menos 12 caracteres');
  else validos.set(ig.codigo, ig);
}
if (validos.size > 5) relatar('SC99', 'FAIL', '(projeto)', 0, `${validos.size} regras ignoradas`, 'Mais de 5 ignorados: corrija o código em vez de ignorar');
for (const a of achados) {
  if (validos.has(a.codigo) && a.codigo !== 'SC99') { a.nivel = a.nivel === 'FAIL' && PISO_INEGOCIAVEL(a.codigo) ? 'FAIL' : 'IGNORADO'; a.motivo = validos.get(a.codigo).motivo; }
}
function PISO_INEGOCIAVEL(c) { return ['SC09', 'SC12', 'SC13', 'SC19', 'SC21', 'SC33'].includes(c); }

// ---------------------------------------------------------------- saída
const ordem = { FAIL: 0, WARN: 1, IGNORADO: 2 };
achados.sort((a, b) => ordem[a.nivel] - ordem[b.nivel] || a.arquivo.localeCompare(b.arquivo) || a.linha - b.linha);
const nFail = achados.filter(a => a.nivel === 'FAIL').length;
const nWarn = achados.filter(a => a.nivel === 'WARN').length;
const nIgn = achados.filter(a => a.nivel === 'IGNORADO').length;

if (opts.json) {
  console.log(JSON.stringify({ arquivos: arquivos.length, fail: nFail, warn: nWarn, ignorados: nIgn, etapa: opts.etapa, achados }, null, 2));
} else {
  for (const a of achados) {
    const onde = a.linha ? `${a.arquivo}:${a.linha}` : a.arquivo;
    console.log(`${a.nivel.padEnd(8)} ${a.codigo}  ${onde}  ${a.msg}${a.nivel === 'IGNORADO' ? `  (motivo: ${a.motivo})` : `\n${' '.repeat(15)}→ ${a.correcao}`}`);
  }
  console.log(`\nsite-craft lint · ${arquivos.length} arquivo(s) · ${nFail} FAIL · ${nWarn} WARN · ${nIgn} ignorado(s)${opts.etapa === 'hero' ? ' · etapa hero' : ''}`);
  console.log(nFail ? 'GATE: FAIL' : 'GATE: OK');
}
process.exit(nFail ? 1 : 0);
