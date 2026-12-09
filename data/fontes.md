# Fontes

Pares curados, todos com licença aberta (Google Fonts = OFL; Fontshare = uso comercial gratuito). Antes de usar, confira a licença atual no site da fonte.

Regras: no máximo 2 famílias (3 com uma em papel único). Carregue só os pesos usados. Defina sempre o fallback.

**Rodízio**: a família de títulos não repete o site anterior do estúdio nem aparece mais de 2 vezes nos últimos 10 (ver o registro de portfólio). Se os últimos sites usaram serifa nos títulos, comece pela seção "Sem serifa nos títulos".

## Pares por sensação

| Sensação | Títulos | Texto | Bom para | Observação |
|---|---|---|---|---|
| Autoridade editorial | Libre Caslon Display | Source Sans 3 | advocacia, consultoria, conteúdo | Caslon pede tamanho grande; não usar no corpo pequeno |
| Clareza clínica humana | Fraunces (opsz alto, SOFT 50) | Inter Tight | odontologia, clínicas, estética | Fraunces tem eixos: use SOFT e WONK com parcimônia |
| Acolhimento calmo | Newsreader | Onest | psicologia, terapia, saúde integrativa | Newsreader no corpo também funciona em páginas de leitura |
| Leitura confortável | Literata | Public Sans | medicina, educação, guias | Ótima em parágrafo longo |
| Robustez de obra | Archivo (wdth 75–100, 700–800) | Archivo | construção, reforma, serviços técnicos | Uma família com larguras diferentes dá voz sem segunda fonte |
| Força condensada | Big Shoulders Display | Hanken Grotesk | obra, academia, eventos | Condensada só em títulos curtos |
| Artesanal firme | Young Serif | Figtree | marcenaria, padaria, café | Young Serif tem um peso só: compense com tamanho |
| Mineral elegante | Newsreader (Display) | Instrument Sans | marmoraria, interiores, imóveis | Deixar a fotografia liderar |
| Refinamento de beleza | Gloock | Figtree | estética, nail, salão | Fuja de cursiva e de Playfair por reflexo |
| Beleza moderna | Fraunces (SOFT 100) | Manrope | salão, cosméticos | Peso 600 no título, 400 no texto |
| Precisão de dados | Inter Tight | Inter Tight + IBM Plex Mono (números) | contabilidade, SaaS, painéis | Ative `tabular-nums` |
| Técnico contemporâneo | Schibsted Grotesk | Schibsted Grotesk | software, startups | Uma família; hierarquia por peso |
| Estúdio minimalista | Switzer (Fontshare) | Switzer | arquitetura, design, portfólio | Tipografia mínima, a obra lidera |
| Estúdio com caráter | General Sans (Fontshare) | Switzer | agências, estúdios | |
| Editorial com contraste | Gambetta (Fontshare) | Satoshi (Fontshare) | marca pessoal, revistas, imóveis de alto padrão | |
| Amigável sem infantil | Bricolage Grotesque (opsz) | Figtree | pet, educação, comunidade | Bricolage em tamanhos grandes; nunca no corpo |
| Clássico literário | EB Garamond | EB Garamond | livros, ebooks, autores | Corpo 18–20px |
| Moderno neutro de serviço | Hanken Grotesk | Hanken Grotesk | limpeza, manutenção, serviços | Personalidade vem da fotografia e da cor |
| Calor de restaurante | Gloock ou Young Serif | Work Sans | restaurante, açaí, café | |
| Esportivo contido | Archivo Narrow | Archivo | academia, esportes | Itálico só se a marca já usa |

## Sem serifa nos títulos

| Sensação | Títulos | Texto | Bom para | Observação |
|---|---|---|---|---|
| Grotesca larga de autoridade | Archivo (wdth 125, 800) | Archivo (wdth 100) | advocacia, engenharia, indústria | Uma família, largura muda o papel |
| Condensada editorial | Big Shoulders Display (700) | Instrument Sans | obra, marcenaria, restaurantes | Caixa alta sólida, sem espaçamento extra |
| Neo-grotesca suíça | Inter Tight (600, −0.03em) | Inter Tight | clínicas modernas, SaaS | Contraste de escala extremo no lugar de outra fonte |
| Grotesca com quirk | Bricolage Grotesque (opsz 96, 700) | Hanken Grotesk | beleza, pet, educação | Tamanhos grandes |
| Arredondada séria | Onest (700) | Onest | saúde, psicologia, infantil sem ser infantil | |
| Técnica com mono | Public Sans (700) + Geist Mono nos números | Public Sans | contabilidade, serviços técnicos | Mono só onde há dado real |
| Display gráfica | Unbounded (600) com moderação | Figtree | eventos, academia, marca jovem | Só no hero e em títulos curtos |
| Humanista calorosa | Familjen Grotesk | Familjen Grotesk | serviços locais, limpeza, café | |

## Usadas demais como voz da marca

Funcionam como texto de interface, mas não dão identidade sozinhas: Inter, Roboto, Poppins, Montserrat, Open Sans, Lato, Nunito, Raleway, Space Grotesk, Geist, Playfair Display (no título), Cormorant (em beleza), Oswald (em obra), Syne, Clash Display. Se uma delas for a escolha, registre o motivo no `DESIGN.md`.

## Carregamento

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,400..700,50&family=Inter+Tight:wght@400;500;600&display=swap" rel="stylesheet">
```

Melhor ainda: baixar os `woff2` e servir do próprio domínio (sem dependência externa, LGPD mais simples), com `@font-face` e `font-display: swap`.

Fallback de métrica para evitar salto:

```css
@font-face {
  font-family: "Fraunces Fallback";
  src: local("Georgia");
  size-adjust: 104%;
  ascent-override: 92%;
}
:root { --font-display: "Fraunces", "Fraunces Fallback", Georgia, serif; }
```
