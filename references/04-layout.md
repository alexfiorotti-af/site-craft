# 04 · Layout

## Container e grid

- Container com largura máxima (1200–1320px para conteúdo, 65ch para texto corrido) e centralizado. Em telas largas crescem as margens, não a linha.
- Margens laterais iguais à esquerda e à direita, em todas as larguras.
- Grid de 12 colunas no desktop, 4 no celular. Trilhas com imagem usam `minmax(0, 1fr)` para a imagem não estourar a coluna.
- Um único gap de coluna no site abaixo do hero. Espaço vertical entre seções vem de uma escala (ex.: 64 / 96 / 128px no desktop, 48 / 64 no celular).
- Título grande com `overflow-wrap: break-word; min-width: 0` para não quebrar o layout no celular com palavra longa.

## O hero

- Uma tela, uma ideia. Título, frase de apoio e ação principal visíveis sem rolar em **1280x800** e **390x844**.
- Altura com `min-height: 100svh` (nunca `100vh`, que fica atrás da barra do navegador no celular), ou com altura natural do conteúdo.
- O hero mostra a coisa: a foto do lugar, o produto funcionando, o trabalho pronto. Não um ícone grande, não um mockup de navegador desenhado à mão.
- Evite o padrão "número grande + legenda pequena + selo + degradê" por reflexo; use só se for mesmo a melhor forma.
- Até 2 botões. O secundário é visualmente menor (texto ou contorno).

## Estruturas de página (escolha uma, não misture três)

| Estrutura | Como é | Bom para |
|---|---|---|
| **Vitrine** | hero com foto grande + faixas alternadas de foto e texto | lugares, restaurantes, hotelaria, beleza |
| **Ficha de serviço** | hero com prova + lista de serviços com preço/escopo + área atendida + contato | prestadores locais, reformas, limpeza |
| **Prova primeiro** | hero com resultado (antes/depois, obra, caso) + como funciona + quem faz | saúde estética, construção, arquitetura |
| **Editorial** | uma coluna larga de leitura, títulos fortes, imagens entre blocos | advogados, consultoria, conteúdo, marca pessoal |
| **Índice de trabalhos** | lista/grade de projetos como a própria página | portfólio, estúdio, arquitetura |
| **Produto ao vivo** | o produto funcionando no hero + momentos de uso + preços | software, app, ferramenta |
| **Oferta única** | preço e promessa como hero, prova logo abaixo, garantia, FAQ | infoproduto, curso, ebook, evento |

## Seções

- **6 a 9 seções** contando hero e rodapé (5 numa página com pouco material).
- Cada seção é um **conteúdo próprio do nicho** (o cardápio, a área atendida, os tratamentos, a obra), não um bloco genérico ("Nossos diferenciais" com 3 ícones).
- Composições diferentes em sequência: nunca duas seções seguidas com a mesma estrutura (ex.: duas grades de 3 cartões).
- O "kit de cartões" é o maior sinal de site gerado: tudo cortado em cartões iguais, mesmo raio, mesma sombra. Prefira lista, tabela, foto grande com texto ao lado, ou texto corrido quando o conteúdo é texto.
- Uma seção de contraste por página no máximo (fundo escuro ou de acento) para marcar o momento de ação.
- Prova social na forma do nicho: avaliações do Google com nome e data (só se reais), fotos de obras com local, antes/depois, logos de convênios aceitos, registro profissional (CRO, OAB, CREA, licença estadual nos EUA) quando o cliente fornecer.

## Navegação

- Nav do site: logo + 3 a 5 links + **uma** ação com o verbo do trabalho. Sticky discreto (fundo sólido ou com leve transparência legível), altura 56–72px.
- No celular: menu em folha/painel com links grandes (48px de altura) e a ação principal fixa visível; ou barra inferior com a ação (ligar / WhatsApp) em negócio local.
- Nunca dois elementos `sticky; top: 0` empilhados sem compensar a altura do primeiro.
- Âncoras internas com `scroll-margin-top` igual à altura da nav.

## Rodapé

- Rodapé é útil, não decorativo: contato por canal, endereço, horários, área atendida, links legais (privacidade, termos), redes, CNPJ/registro quando o cliente quer.
- Uma linha final com © ano atual e nome.
- Nada de frase de efeito sem função ("Feito com amor em…") a menos que o cliente peça.

## Painel e app (modo Operar)

- Navegação de um andar só. No celular, barra inferior com até 4 áreas + uma ação central; no desktop, menu lateral.
- A primeira tela responde "o que faço agora": o título é a informação ("5 atendimentos hoje"), números como texto, a próxima ação com botão.
- Tabelas de 4+ colunas viram lista de linhas no celular.
- Visões da mesma área (Dia/Semana/Mês) são seletor segmentado dentro da página, não abas de navegação.
