# 08 · Acessibilidade

Acessibilidade aqui é piso, não etapa final. Meta: WCAG 2.2 nível AA.

## Estrutura

- `<html lang="pt-BR">` (ou `en-US`) correto.
- Marcos: `<header>`, `<nav>`, `<main>`, `<footer>`; um `<h1>` por página; títulos em ordem (não pular de `h2` para `h4`).
- Link "Pular para o conteúdo" como primeiro elemento focável, visível ao receber foco.
- Elementos de verdade: `<button>` para ação, `<a href>` para navegação. Nunca `<div onclick>`.
- Listas como `<ul>/<ol>`, tabelas com `<th scope>`.

## Teclado

- Tudo que funciona com mouse funciona com Tab, Enter, Espaço e Esc.
- Ordem de foco segue a ordem visual.
- `:focus-visible` com anel visível (3:1), aparece na hora.
- Menu mobile e modal: foco vai para dentro ao abrir, fica preso enquanto aberto, volta para o gatilho ao fechar; Esc fecha.
- `aria-expanded` no botão que abre menu/acordeão; `aria-current="page"` no link da página atual.

## Imagens e mídia

- `alt` descreve o que a imagem informa ("Cozinha reformada com bancada de quartzo branco"), não "imagem de". Decorativa: `alt=""`.
- Vídeo com legenda quando tem fala; vídeo de fundo: `autoplay muted loop playsinline`, com `poster` e um botão de pausa se dura mais de 5s.
- Ícone decorativo: `aria-hidden="true"`.

## Formulários

- Todo campo tem `<label>` visível e associado (`for`/`id`). Placeholder não é rótulo.
- Campos obrigatórios marcados em texto ("obrigatório"), não só com asterisco.
- Erro: mensagem ao lado do campo, ligada por `aria-describedby`, com `aria-invalid="true"`; resumo de erros no topo em formulários longos.
- Não validar enquanto a pessoa ainda está digitando o primeiro caractere; valide ao sair do campo ou ao enviar.
- Grupo de opções (como "Forma de contato preferida") com `<fieldset>` + `<legend>`.

## Cor e texto

- Contraste calculado (ver `03-cor.md`). Informação nunca só por cor.
- Texto redimensionável até 200% sem quebrar (unidades `rem`, sem altura fixa em blocos de texto).
- Nada de texto dentro de imagem quando pode ser texto real.

## Movimento

- `prefers-reduced-motion` respeitado (ver `05-motion.md`).
- Nada pisca mais de 3 vezes por segundo.
- Carrossel automático tem pausa; prefira não ter carrossel automático.

## Conferência rápida

1. Navegue a página inteira só com o teclado.
2. Zoom de 200% no navegador.
3. Leitor de tela por 2 minutos (VoiceOver: Cmd+F5; NVDA no Windows) na página inicial e no formulário.
4. Lint (`SC08`, `SC09`, `SC12`, `SC13`, `SC33`).
5. Lighthouse ou axe para pegar o resto.
