# Redesenhar e estudar

## Verbo redesenhar

Mantém o que o site **é**: conteúdo factual, rotas e URLs, formulários e integrações, rastreamento, textos legais. Troca o que o site **parece**: sistema visual, layout, hierarquia, movimento. O visual antigo é evidência do que não funcionou, não um ponto de partida para "dar um tapa".

### Passos

1. **Inventário antes de mexer** (registre no relatório):
   - páginas e URLs (não quebrar links indexados; se mudar uma URL, criar redirect 301);
   - formulários, destinos e IDs de rastreamento;
   - todo texto factual (endereço, telefone, preços, serviços, registros);
   - imagens que são do cliente (ficam) e as de banco (podem sair);
   - o que o cliente gosta e quer manter (pergunte se não souber).
2. **Prints do estado atual** em 1440 e 390, e o lint rodado no site atual: é a linha de base para comparar.
3. **Fluxo de criação** a partir do passo 2 (Forma), com o inventário como material real.
4. **Trabalhe em branch** (`redesign/AAAA-MM`), nunca direto na branch que publica. Preview na Vercel para aprovação.
5. **Comparação final**: prints antes/depois lado a lado, lint antes/depois (FAIL e WARN), Lighthouse antes/depois.
6. Antes de publicar: checar redirects, formulário de ponta a ponta, eventos disparando, Search Console sem novos erros na semana seguinte.

### Revisão parcial (pedido pontual num site existente)

Faça só o que foi pedido, no sistema que o site já tem (tokens, componentes, nomes de classe). Se o pedido esbarrar num problema do Piso no mesmo trecho, corrija e avise numa linha; problemas fora do trecho vão para uma lista de sugestões, sem editar.

## Verbo estudar

Extrai a gramática visual de uma referência (URL ou print) para um `DESIGN.md`, sem copiar marca, texto, imagens ou código.

1. Observe e registre: estrutura de página (quais seções, em que ordem), escala tipográfica e famílias (ou parecidas livres), paleta em papéis (fundo, tinta, acento), raios, densidade, ritmo de espaçamento, tipo de movimento, como mostram prova.
2. Traduza em decisões **abstratas** no `templates/DESIGN.md` ("títulos em serifa de contraste alto, 1.333 de escala, fundo frio quase branco, acento único saturado só nos botões").
3. Troque tudo o que é identidade da referência: nome, logo, cores exatas de marca, fotos, textos, ilustrações próprias.
4. Declare a referência na seção "Origem" do `DESIGN.md`.

Nunca reproduza o site de outra empresa de forma que possa ser confundido com ele.

## Biblioteca de referências

Para estudar sistemas de marcas conhecidas como **referência de gramática** (não para clonar), a coleção aberta `VoltAgent/awesome-design-md` reúne `DESIGN.md` de dezenas de produtos. Use para calibrar escala, densidade e papéis de cor; a identidade continua sendo a do cliente.
