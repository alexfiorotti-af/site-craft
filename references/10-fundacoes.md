# 10 · Fundações

O que todo site publicado precisa ter, independente do design. Para SEO de conteúdo, GEO e schema completo, use a skill de SEO do projeto depois desta etapa.

## `<head>` mínimo

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
  <title>Serviço principal em Cidade | Nome do Negócio</title>            <!-- até ~60 caracteres -->
  <meta name="description" content="O que é, para quem, onde e a ação.">   <!-- 120 a 160 caracteres -->
  <link rel="canonical" href="https://dominio.com/">
  <meta name="theme-color" media="(prefers-color-scheme: light)" content="#...">
  <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#...">

  <meta property="og:type" content="website">
  <meta property="og:title" content="...">
  <meta property="og:description" content="...">
  <meta property="og:image" content="https://dominio.com/og.jpg">       <!-- 1200x630 -->
  <meta property="og:url" content="https://dominio.com/">
  <meta property="og:locale" content="pt_BR">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">           <!-- 180x180 -->
  <link rel="manifest" href="/site.webmanifest">

  <link rel="preload" href="/fonts/display.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/site.css">
  <script type="speculationrules">
  { "prerender": [{ "where": { "href_matches": "/*" }, "eagerness": "moderate" }] }
  </script>                                                              <!-- próxima página quase instantânea -->
</head>
```

## Arquivos que não podem faltar

| Arquivo | Para quê |
|---|---|
| `favicon.svg` + `favicon.ico` + `apple-touch-icon.png` | aba, favoritos, tela inicial |
| `og.jpg` 1200x630 | prévia no WhatsApp, Instagram, LinkedIn |
| `robots.txt` | liberar buscadores e robôs de IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended), apontar o sitemap |
| `sitemap.xml` | todas as páginas públicas |
| `404.html` | página de erro com a nav, uma frase e o caminho de volta |
| `privacidade` (+ `termos` se houver venda/cadastro) | LGPD / exigência de anúncios; rascunho marcado como rascunho, nunca como parecer jurídico |
| `site.webmanifest` | nome, cores, ícones |
| `vercel.json` (ou config do host) | cabeçalhos de segurança, redirects, `cleanUrls` |

## Performance (metas)

- LCP < 2.5s, CLS < 0.1, INP < 200ms no celular.
- Imagens em AVIF/WebP com `srcset` e `sizes`; `width` e `height` sempre; `loading="lazy"` fora da primeira tela; a imagem do hero com `fetchpriority="high"` e sem lazy.
- Fontes: no máximo 2 famílias e 4 arquivos, `woff2`, `font-display: swap`, a principal pré-carregada.
- CSS crítico pequeno; JavaScript só onde há interação. Site institucional não precisa de framework rodando no navegador: HTML estático gerado (Vite + Tailwind, Astro, ou HTML puro) basta.
- Vídeo de fundo: curto, comprimido, com `poster`, e trocado por imagem no celular quando pesado.
- Terceiros (pixel, chat, mapas) carregados depois da página interativa; mapa do Google como imagem estática com link, ou iframe com `loading="lazy"`.

## Cabeçalhos de segurança (Vercel)

```json
{
  "cleanUrls": true,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    }
  ]
}
```

HTTPS forçado e HSTS já vêm na Vercel com domínio próprio configurado.

## Segredos

Nenhuma chave, token ou senha no repositório. IDs públicos (GA4, Pixel, GTM) num arquivo único de configuração, para trocar sem caçar no código. Chaves privadas em variáveis de ambiente do host.

## Antes de publicar

1. Lint sem FAIL.
2. Lighthouse no celular: Performance 90+, Acessibilidade 95+, Boas práticas 95+, SEO 95+.
3. Prévia do link colada no WhatsApp mostra imagem, título e descrição.
4. 404 testado com uma URL inventada.
5. Formulário testado de ponta a ponta (chegou no destino?).
6. Domínio com e sem `www` caindo no mesmo endereço.
