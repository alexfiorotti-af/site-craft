#!/usr/bin/env node
// site-craft dna — extrai o "DNA" visual de um site construído e mede a distância
// para os últimos sites do estúdio (registro PORTFOLIO.md). Sem dependências. Node 18+.
//
// Uso:
//   node dna.mjs <pasta-do-build-ou-index.html>                      → mostra o DNA
//   node dna.mjs <build> --linha --nome site.com --nicho odontologia → linha pronta para o PORTFOLIO.md
//   node dna.mjs <build> --comparar PORTFOLIO.md [--ultimos 5]       → distância; sai com 1 se estiver perto demais
//   node dna.mjs <build> --json

import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const argv = process.argv.slice(2);
const opt = { alvo: null, linha: false, json: false, comparar: null, ultimos: 5, nome: '', nicho: '' };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--linha') opt.linha = true;
  else if (a === '--json') opt.json = true;
  else if (a === '--comparar') opt.comparar = argv[++i];
  else if (a === '--ultimos') opt.ultimos = Number(argv[++i]) || 5;
  else if (a === '--nome') opt.nome = argv[++i] || '';
  else if (a === '--nicho') opt.nicho = argv[++i] || '';
  else if (!opt.alvo) opt.alvo = a;
}
if (!opt.alvo) { console.log('Uso: node dna.mjs <build|index.html> [--linha --nome X --nicho Y] [--comparar PORTFOLIO.md] [--json]'); process.exit(2); }

// ------------------------------------------------------------ leitura
let indexPath = resolve(opt.alvo);
if (statSync(indexPath).isDirectory()) indexPath = join(indexPath, 'index.html');
if (!existsSync(indexPath)) { console.error(`não achei ${indexPath}`); process.exit(2); }
const html = readFileSync(indexPath, 'utf8');
const base = dirname(indexPath);
let css = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]).join('\n');
for (const m of html.matchAll(/<link\b[^>]*rel\s*=\s*["']?stylesheet[^>]*>/gi)) {
  const href = (m[0].match(/href\s*=\s*["']([^"']+)["']/i) || [])[1];
  if (!href || /^https?:/.test(href)) continue;
  const p = href.startsWith('/') ? join(resolve(opt.alvo), href) : join(base, href);
  const alt = join(base, href.replace(/^\//, ''));
  for (const c of [p, alt]) if (existsSync(c) && statSync(c).isFile()) { css += '\n' + readFileSync(c, 'utf8'); break; }
}
css = css.replace(/\/\*[\s\S]*?\*\//g, '');

// ------------------------------------------------------------ utilidades
const vars = {};
for (const m of css.matchAll(/(--[\w-]+)\s*:\s*([^;}{]+)/g)) if (!(m[1] in vars)) vars[m[1]] = m[2].trim();
const resolver = (v, n = 0) => (n > 6 || !v) ? v : v.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^)]*))?\)/g, (_, k, fb) => resolver(vars[k] ?? fb ?? '', n + 1));
function decl(seletorRx, prop) {
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!seletorRx.test(m[1].trim())) continue;
    const d = m[2].match(new RegExp(`(?:^|;)\\s*(?:${prop})\\s*:\\s*([^;]+)`, "i"));
    if (d) return resolver(d[d.length - 1].trim());
  }
  return null;
}
const primeiraFamilia = (v) => v ? v.split(',')[0].trim().replace(/^["']|["']$/g, '') : '';

function corParaOklchAprox(v) {
  if (!v) return null;
  v = v.trim().toLowerCase();
  let m = v.match(/oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)/);
  if (m) return { L: m[2] ? +m[1] / 100 : +m[1], C: +m[3], H: +m[4] };
  let rgb = null;
  m = v.match(/#([0-9a-f]{3,8})\b/);
  if (m) { let h = m[1]; if (h.length <= 4) h = h.slice(0, 3).split('').map(c => c + c).join(''); rgb = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); }
  m = !rgb && v.match(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/);
  if (m) rgb = [+m[1], +m[2], +m[3]];
  if (!rgb) { if (/\bwhite\b/.test(v)) rgb = [255, 255, 255]; else if (/\bblack\b/.test(v)) rgb = [0, 0, 0]; else return null; }
  // sRGB -> OKLab -> OKLCH
  const lin = rgb.map(c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  const l = Math.cbrt(0.4122214708 * lin[0] + 0.5363325363 * lin[1] + 0.0514459929 * lin[2]);
  const mm = Math.cbrt(0.2119034982 * lin[0] + 0.6806995451 * lin[1] + 0.1073969566 * lin[2]);
  const s = Math.cbrt(0.0883024619 * lin[0] + 0.2817188376 * lin[1] + 0.6299787005 * lin[2]);
  const L = 0.2104542553 * l + 0.7936177850 * mm - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.4285922050 * mm + 0.4505937099 * s;
  const b = 0.0259040371 * l + 0.7827717662 * mm - 0.8086757660 * s;
  return { L, C: Math.hypot(a, b), H: (Math.atan2(b, a) * 180 / Math.PI + 360) % 360 };
}
function familiaFundo(cor) {
  if (!cor) return 'indefinido';
  if (cor.L < 0.32) return 'escuro';
  if (cor.C > 0.08) return 'cor como fundo';
  if (cor.L < 0.8) return 'mineral';
  if (cor.C > 0.008 && cor.H >= 30 && cor.H <= 110) return 'claro quente';
  return 'claro frio';
}

// ------------------------------------------------------------ DNA
const corpo = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? html;
const secoes = [...corpo.matchAll(/<section\b([^>]*)>/gi)];
const idsSecoes = secoes.map(m => (m[1].match(/\sid\s*=\s*["']([^"']+)["']/i) || m[1].match(/\sclass\s*=\s*["']([^"'\s]+)/i) || [, '?'])[1]);
const heroIni = secoes[0]?.index ?? 0;
const heroFim = secoes[1]?.index ?? Math.min(corpo.length, heroIni + 8000);
const hero = corpo.slice(heroIni, heroFim);
const heroClasses = (secoes[0]?.[1].match(/class\s*=\s*["']([^"']+)["']/i) || [, ''])[1];

const titulos = primeiraFamilia(resolver(vars['--font-display'] || vars['--font-heading'] || vars['--font-title'] || '') || decl(/(^|,)\s*(h1|\.display|\.h1)\b/, 'font-family') || decl(/^(body|html)$/, 'font-family') || ((css.match(/font-family\s*:\s*([^;}]+)/) || [])[1]));
const texto = primeiraFamilia(resolver(vars['--font-text'] || vars['--font-body'] || vars['--font-sans'] || '') || decl(/^(body|html)$/, 'font-family') || decl(/(^|,)\s*(p|\.lead)\b/, 'font-family'));
const corFundo = resolver(decl(/^body$/, 'background(-color)?') || vars['--bg'] || vars['--background'] || vars['--paper'] || vars['--cream'] || '');
const fundo = familiaFundo(corParaOklchAprox(corFundo));

let heroTom = 'claro';
if (/\b(dark|escuro|inverse|night)\b/i.test(heroClasses)) heroTom = 'escuro';
else {
  const cls = heroClasses.split(/\s+/).filter(Boolean).map(c => c.replace(/[^\w-]/g, ''));
  for (const c of cls) {
    const bg = decl(new RegExp(`^\\.${c}$`), 'background(-color)?');
    const o = corParaOklchAprox(bg);
    if (o) { heroTom = o.L < 0.4 ? 'escuro' : (o.C > 0.08 ? 'cor' : 'claro'); break; }
  }
}

const nImgsHero = (hero.match(/<img\b/gi) || []).length + (hero.match(/<picture\b/gi) || []).length * 0;
const temVideoHero = /<video\b/i.test(hero);
const heroDuasColunas = (() => {
  const cls = [...hero.matchAll(/class\s*=\s*["']([^"']+)["']/gi)].flatMap(m => m[1].split(/\s+/)).slice(0, 12);
  for (const c of cls) {
    const g = decl(new RegExp(`^\\.${c.replace(/[^\w-]/g, '')}$`), 'grid-template-columns');
    if (g && g.split(/\s+(?![^(]*\))/).length === 2) return true;
  }
  return false;
})();
let heroArq = 'indefinido';
if (/<canvas\b/i.test(hero)) heroArq = 'sequência de rolagem';
else if (/type\s*=\s*["']range["']|before|antes-depois|compare/i.test(hero)) heroArq = 'antes/depois';
else if (/<form\b|<select\b|calculadora|horarios|slots/i.test(hero)) heroArq = 'ferramenta';
else if (nImgsHero >= 3) heroArq = 'mosaico';
else if (heroDuasColunas && (nImgsHero >= 1 || temVideoHero)) heroArq = 'dividido';
else if (nImgsHero === 0 && !temVideoHero) heroArq = 'tipográfico';
else heroArq = 'imagem única (sangria ou faixa)';

const mecanicas = [];
if (/scroll-snap-type/.test(css)) mecanicas.push('galeria com encaixe');
if (/animation-timeline/.test(css)) mecanicas.push('animação por rolagem');
if (/@view-transition/.test(css)) mecanicas.push('view transitions');
if (/position\s*:\s*sticky/.test(css.replace(/\.(site-)?header[^{]*\{[^}]*\}/g, ''))) mecanicas.push('sticky');
if (/marquee|ticker/i.test(html + css)) mecanicas.push('letreiro');
if (/type\s*=\s*["']range["']/i.test(corpo)) mecanicas.push('comparador/controle');
if (/role\s*=\s*["']tablist["']/i.test(corpo)) mecanicas.push('abas');
if (/<details\b/i.test(corpo)) mecanicas.push('acordeão');
if (/speculationrules/.test(html)) mecanicas.push('speculation rules');

const dna = {
  site: opt.nome || '',
  nicho: opt.nicho || '',
  hero: heroArq,
  titulos: titulos || 'indefinido',
  texto: texto || 'indefinido',
  fundo,
  heroTom,
  mecanica: mecanicas.join(', ') || 'nenhuma',
  secoes: secoes.length,
  ordem: idsSecoes.join(' → '),
};

// ------------------------------------------------------------ saída
const hoje = new Date().toLocaleDateString('sv-SE');
if (opt.linha) {
  console.log(`| ${hoje} | ${dna.site || '?'} | ${dna.nicho || '?'} | ${dna.hero} | ${dna.titulos} | ${dna.texto} | ${dna.fundo} | ${dna.heroTom} | ${dna.mecanica} | ${dna.secoes} | (preencher) |`);
}
if (!opt.comparar) {
  if (opt.json) console.log(JSON.stringify(dna, null, 2));
  else if (!opt.linha) for (const [k, v] of Object.entries(dna)) if (v !== '') console.log(`${k.padEnd(9)} ${v}`);
  process.exit(0);
}

// comparar com o registro
const reg = readFileSync(opt.comparar, 'utf8').split('\n').filter(l => /^\|/.test(l));
const cab = reg[0]?.split('|').slice(1, -1).map(c => c.trim().toLowerCase()) || [];
const idx = (nome) => cab.findIndex(c => c.startsWith(nome));
const linhas = reg.slice(2).map(l => l.split('|').slice(1, -1).map(c => c.trim()))
  .filter(c => c.length >= cab.length - 1 && !/AAAA/.test(c[0]))
  .filter(c => !opt.nome || (c[idx('site')] || '').toLowerCase() !== opt.nome.toLowerCase())
  .slice(0, opt.ultimos);
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
const eixos = [
  ['hero', 'hero', (a, b) => norm(a) !== norm(b)],
  ['titulos', 'títulos', (a, b) => norm(a) !== norm(b)],
  ['fundo', 'fundo', (a, b) => norm(a) !== norm(b)],
  ['heroTom', 'hero claro', (a, b) => norm(a) !== norm(b)],
  ['mecanica', 'mecânica', (a, b) => { const comum = new Set(['nenhuma', 'acordeao', 'sticky', 'speculation rules', 'view transitions']); const A = new Set(norm(a).split(/\s*,\s*/).filter(x => x && !comum.has(x))); const B = new Set(norm(b).split(/\s*,\s*/)); return ![...A].some(x => B.has(x)); }],
  ['secoes', 'seções', (a, b) => Math.abs(Number(a) - Number(b)) >= 2 || isNaN(Number(b))],
];
let falhou = false;
const resultado = [];
linhas.forEach((c, i) => {
  const difs = [], iguais = [];
  for (const [k, col, dif] of eixos) {
    const j = idx(col);
    if (j < 0) continue;
    (dif(dna[k], c[j]) ? difs : iguais).push(col);
  }
  let ok = difs.length >= 3;
  const regras = [];
  if (i === 0) {
    if (iguais.includes('hero')) { ok = false; regras.push('mesmo hero do site anterior'); }
    if (iguais.includes('títulos')) { ok = false; regras.push('mesma fonte de títulos do site anterior'); }
  }
  if (!ok) falhou = true;
  resultado.push({ site: c[idx('site')], diferentes: difs.length, iguais, ok, regras });
});
if (opt.json) console.log(JSON.stringify({ dna, comparacao: resultado, ok: !falhou }, null, 2));
else {
  console.log(`DNA  hero ${dna.hero} · títulos ${dna.titulos} · fundo ${dna.fundo} · hero ${dna.heroTom} · mecânica ${dna.mecanica} · ${dna.secoes} seções`);
  for (const r of resultado) {
    console.log(`${r.ok ? 'OK   ' : 'PERTO'} ${String(r.site).padEnd(28)} ${r.diferentes}/6 eixos diferentes${r.iguais.length ? ` · igual em: ${r.iguais.join(', ')}` : ''}${r.regras.length ? ` · ${r.regras.join('; ')}` : ''}`);
  }
  console.log(falhou ? '\nDISTÂNCIA: FAIL  troque eixos (references/12-variacao.md)' : '\nDISTÂNCIA: OK');
}
process.exit(falhou ? 1 : 0);
