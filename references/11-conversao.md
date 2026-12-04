# 11 · Conversão (negócio local e serviços)

Site de negócio local existe para gerar contato. Design bonito que não gera ligação é um cartão de visita caro.

## Canais de contato

- Os canais que o cliente realmente atende, na ordem de preferência dele: no Brasil normalmente WhatsApp > telefone > formulário; nos EUA normalmente Call / Text > formulário > e-mail.
- Telefone como link `tel:` com o número no formato local; WhatsApp como `https://wa.me/55DDDNUMERO?text=` com mensagem inicial que diz de onde veio ("Olá! Vim pelo site e quero um orçamento de…").
- No celular, uma barra fixa inferior com as duas ações principais (ex.: Ligar · WhatsApp, ou Call · Text) depois que o hero sai da tela.
- Contato visível em três lugares: nav, hero (ou logo abaixo) e rodapé, mais um bloco de contato no fim da página.

## Formulário de orçamento

- Curto: nome, telefone, e-mail (opcional quando o canal é telefone), serviço (select), mensagem (opcional), cidade/CEP quando a área atendida importa.
- **Forma de contato preferida**: grupo de opções (Ligação / Mensagem / E-mail; nos EUA, "Preferred Contact Method: Call / Text / Email"), com `fieldset` + `legend`.
- Um botão com o verbo ("Pedir orçamento grátis" só se for grátis de verdade).
- Proteção contra spam sem atrito: campo "pote de mel" escondido + tempo mínimo de preenchimento; reCAPTCHA invisível só se o spam aparecer.
- Envio para o destino que o cliente usa (e-mail, planilha, CRM, webhook). Enquanto não houver destino, o formulário fica pronto com o endpoint num único lugar de configuração e um aviso no relatório.
- Depois do envio: página ou estado de obrigado com o próximo passo, que também dispara o evento de conversão.

## Medição

Prepare tudo, mesmo antes de ter os IDs:

- **Um arquivo de configuração** (`config.js` ou `site.config.json`) com GA4, GTM, Meta Pixel e endpoint do formulário. Vazio = nada carrega.
- **Eventos por canal**: clique em telefone (`contact_call`), WhatsApp (`contact_whatsapp`), SMS (`contact_text`), e-mail (`contact_email`), envio do formulário (`generate_lead` com o canal preferido como parâmetro).
- Meta Pixel: `Contact` nos cliques de canal e `Lead` no envio; correspondência avançada (e-mail e telefone normalizados) só com consentimento e conforme a política de privacidade.
- UTM preservada: guarde `utm_*` e `gclid`/`fbclid` da primeira visita (sessionStorage) e envie junto com o formulário.
- Banner de cookies quando houver pixel/analytics em site brasileiro (LGPD) ou europeu; recusar é tão fácil quanto aceitar.

## Prova local

- Área atendida como lista de cidades/bairros reais (não um mapa decorativo).
- Avaliações reais do Google com nome, nota e data, ou um link "Ver avaliações no Google". Nunca escrever avaliação.
- Fotos de trabalhos com local e tipo de serviço.
- Licença, seguro, registro profissional e anos de mercado só se o cliente forneceu.
- Horário de atendimento e tempo médio de resposta só se o cliente garantir.

## Página por serviço

Quando o negócio tem 3 ou mais serviços distintos, cada serviço importante ganha sua página (melhor para busca e para anúncio): título com serviço + cidade, o que inclui, fotos daquele serviço, perguntas frequentes daquele serviço, e o mesmo bloco de contato.

## Checklist de conversão

1. Ação principal visível sem rolar no celular.
2. Telefone e WhatsApp clicáveis e testados.
3. Formulário com no máximo 6 campos e forma de contato preferida.
4. Eventos disparando (testar com o modo de depuração do GA4 / Pixel Helper).
5. Obrigado com próximo passo.
6. Nenhuma prova inventada.
