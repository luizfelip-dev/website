<div align="center">
  <img src="assets/favicon.svg" alt="Marca do Nivela" width="64" height="64">
  <h1>Nivela — Controle Financeiro</h1>
  <p>Acompanhe seu saldo, organize suas contas e planeje suas metas.</p>
  <p>
    <img src="docs/readme/tecnologias/html5.svg" alt="HTML5" width="24" height="24">
    &nbsp;
    <img src="docs/readme/tecnologias/css3.svg" alt="CSS3" width="24" height="24">
    &nbsp;
    <img src="docs/readme/tecnologias/javascript.svg" alt="JavaScript" width="24" height="24">
  </p>
  <p><a href="https://luizfelip-dev.github.io/website/login.html"><strong>Abrir o Nivela ↗</strong></a></p>
</div>

O Nivela é um painel de finanças pessoais feito para o trabalho final de **Desenvolvimento de Interfaces do CEUB**. A interface usa HTML, CSS e JavaScript puro e é publicada pelo GitHub Pages. O Supabase cuida do acesso às contas e guarda os dados no PostgreSQL.

## Como começar

Escolha **Criar conta** e informe um usuário, uma senha e a confirmação. O cadastro dispensa e-mail. Uma conta nova começa com saldo e limites zerados. Você pode informar um saldo inicial, registrar movimentações e definir seus orçamentos.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/painel-escuro.png">
  <img src="docs/readme/painel-claro.png" alt="Painel do Nivela com resumo financeiro, gráficos, agenda e orçamentos" width="100%">
</picture>

*A captura mostra dados ilustrativos.*

## O que o painel faz

- **Resumo e gráficos.** Mostram receitas recebidas, despesas pagas e o resultado do mês. O saldo total também considera o saldo inicial e os movimentos confirmados dos meses anteriores.
- **Contas e movimentações.** Você pode cadastrar, editar, excluir, pesquisar e confirmar lançamentos. Uma compra pode ser dividida em **2 a 24 parcelas**. Uma repetição mensal gera **12 lançamentos**.
- **Orçamentos e metas.** Os limites incluem despesas pagas e previstas. Os avisos aparecem a partir de **80% e 100%**. As metas acompanham o valor que você informa ter guardado.
- **Leitura e ajuda.** O painel tem dicas financeiras, suporte com protocolo, navegação por teclado, tema escuro, alto contraste e ajuste de fonte de **87,5% a 125%**.

Cada conta tem acesso aos próprios registros pelas regras do banco (RLS). As preferências de leitura ficam no navegador. Os lançamentos são cadastrados manualmente e podem ser consultados de outro dispositivo após o login.

## Onde encontrar o código

O painel fica em [index.html](index.html), a entrada e o cadastro ficam em [login.html](login.html), e **todos os estilos** ficam em [assets/css/style.css](assets/css/style.css). Os sete scripts do navegador estão em [assets/js](assets/js). Os blocos numerados ajudam a localizar cada trecho com **Ctrl + F**.

| Para ver… | Arquivo | Procure por |
| --- | --- | --- |
| Como a conta é criada | [session.js](assets/js/session.js) | `ENTRADA E CADASTRO` |
| Como o painel calcula o resultado | [app.js](assets/js/app.js) | `RESUMO MENSAL` |
| Como funcionam os avisos de orçamento | [app.js](assets/js/app.js) | `ORCAMENTOS E ALERTAS` |
| Como uma compra é dividida | [app.js](assets/js/app.js) | `PARCELAS E REPETICAO MENSAL` |
| Onde a transação é salva | [data.js](assets/js/data.js) | `SALVAR E EDITAR TRANSACOES` |
| Onde ficam as dicas e o tempo de troca | [index.html](index.html) e [carousel.js](assets/js/carousel.js) | `CARROSSEL DE DICAS` e `ROTATION_INTERVAL_MS` |
| Como o site muda o tema e a fonte | [accessibility.js](assets/js/accessibility.js) | `APLICAR TEMA E FONTE` |
| Onde ajustar as cores | [style.css](assets/css/style.css) | `CORES DO TEMA CLARO`, `TEMA ESCURO` e `ALTO CONTRASTE` |

## Documentação e testes

- [Configuração do Supabase, tabelas e limites de cadastro](supabase/README.md)
- [Como rodar os 79 testes automatizados](tests/README.md)
- [O que foi verificado no Supabase real e em simulação](docs/validacao-supabase.md)

**Luiz Felipe Ribeiro de Mello** · Desenvolvimento de Interfaces (2/2026) · CEUB · Prof. Dr. Felipe Batista da Silva

Fonte [Inter](https://github.com/rsms/inter) com [licença local](assets/fonts/OFL.txt). Ícones das tecnologias do [Devicon](https://github.com/devicons/devicon) com [licença local](docs/readme/tecnologias/LICENSE).
