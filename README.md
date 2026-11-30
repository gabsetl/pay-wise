# PayWise

Dashboard financeiro pessoal com identidade visual inspirada no PayPal, feito com HTML, CSS, JavaScript, Bootstrap 5 e Chart.js. Preparado para publicação no GitHub Pages.

## Rodar localmente
Abra `index.html` no navegador. Para uma experiência mais consistente, use uma extensão de servidor local (por exemplo, Live Server no VS Code).

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (por exemplo `meu-financeiro`).
2. Envie todos os arquivos e pastas deste projeto para a raiz do repositório.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde a publicação e acesse o endereço informado pelo GitHub Pages.

## Dados e privacidade
- Os dados são salvos no `localStorage` do navegador.
- Eles não são enviados ao GitHub nem a um servidor.
- Cada navegador/dispositivo possui seu próprio armazenamento.
- Limpar os dados do site ou trocar de navegador pode apagar o conteúdo local.
- Use **Exportar backup** regularmente e guarde o JSON em local privado.
- Não inclua dados financeiros reais, backups ou informações pessoais no repositório.

## Dados iniciais
O projeto começa totalmente vazio: nenhuma conta, saldo, investimento, despesa, receita ou benefício é pré-cadastrado. A planilha enviada foi usada somente como referência para definir as áreas e os campos do dashboard. A versão 2 utiliza uma nova chave de armazenamento (`meuFinanceiro.v2`), portanto não carrega automaticamente os dados locais da versão anterior.

## Regras da projeção
Saldo projetado = saldos atuais das contas bancárias + receitas do mês + despesas do mês (subtraídas).
- O FGTS não entra no dinheiro disponível.
- Investimentos, FGTS e o valor mensal dos benefícios cadastrados entram no patrimônio líquido estimado.
- VA/VR são exibidos separadamente e não somados ao saldo bancário disponível; seus valores são adicionados ao patrimônio líquido estimado, conforme solicitado.
- Benefícios cadastrados representam valores mensais; nesta versão, não há histórico de consumo por benefício.
- As contas e investimentos são saldos atuais, não possuem histórico mensal nesta versão.

## Limitações da versão 2.0
- Sem autenticação, backend ou sincronização entre dispositivos.
- Dados guardados apenas no navegador.
- A seleção de mês filtra lançamentos e projeções, mas os saldos de contas/investimentos são os saldos atuais informados.
- Não é um serviço bancário e não substitui conferência financeira.
