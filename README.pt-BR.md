# Fundo Mágico

[English](README.md) | **Português (Brasil)**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Gemini API](https://img.shields.io/badge/Gemini_API-4285F4?style=flat-square&logo=googlegemini&logoColor=white) ![Netlify](https://img.shields.io/badge/Netlify-007D80?style=flat-square&logo=netlify&logoColor=white)

Aplicação web que transforma descrições em backgrounds criativos com inteligência artificial, aplicando o resultado diretamente ao fundo da própria página e exibindo o código HTML/CSS para reutilização.

## Demonstração

**[Acessar Fundo Mágico](https://fundomagico.moacirk.com.br/)**

A demonstração principal está hospedada na Vercel. A [versão anterior na Netlify](https://fundosmagico.netlify.app/) continua no ar.

Descreva o fundo, clique em **Gerar Background Mágico** e veja o próprio site mudar de fundo em tempo real. O fundo gerado é temporário: fica apenas no navegador daquela aba, não altera os arquivos do projeto, não é salvo pela aplicação e desaparece ao recarregar a página. Também é possível clicar em **Restaurar fundo original**. Não é necessário criar conta para utilizar a demonstração. O botão **Ver exemplo sem IA** funciona mesmo se a cota gratuita estiver indisponível.

![Captura real do Fundo Mágico com um fundo de aurora aplicado à página](docs/fundo-magico.png)

*Captura da aplicação em execução no Chrome, utilizando o exemplo local de aurora, sem consumir a cota da IA.*

## Funcionalidades

- Geração de backgrounds a partir de descrições em linguagem natural.
- Aplicação em tempo real ao fundo do próprio site, sem persistência entre recarregamentos.
- Exibição do HTML e CSS para reutilização.
- Restauração do fundo original e exemplos locais sem IA.
- Interface responsiva e camada decorativa isolada, sem execução de scripts gerados.
- Integração serverless com proteção da chave, validação e limitação de requisições.

## Tecnologias

- HTML5, CSS3 e JavaScript
- Google Gemini API (Gemini 3.5 Flash-Lite)
- Vercel Functions e Netlify Functions (Node.js, backend serverless)
- Git e GitHub

## Evolução do projeto — dezembro de 2026

Quando desenvolvi o Fundo Mágico, utilizei o n8n para intermediar a comunicação com a inteligência artificial. Com o encerramento dos créditos da integração anterior, o webhook deixou de funcionar.

Ao revisar meus projetos para o portfólio, inicialmente optei pelo Puter.js para recuperar a funcionalidade. Depois, decidi migrar para a API oficial do Google Gemini utilizando Netlify Functions. Minha motivação foi melhorar a experiência de quem visita o projeto: agora a geração não exige que o visitante crie uma conta em outro serviço.

Nessa nova etapa, passei a utilizar um backend serverless para fazer a comunicação com a IA e proteger a chave de API. Mantive a identidade visual original, a validação da resposta, os limites de requisições e os exemplos que funcionam sem IA. Ajustei a exibição para respeitar a proposta original: o HTML e o CSS gerados passam a compor o fundo do próprio site, em uma camada isolada atrás dos controles, sem janela de prévia separada. O histórico das integrações anteriores permanece nos commits.

## Arquitetura

Navegador → POST /api/generate → Vercel Function → Google Gemini API → JSON (HTML e CSS) → fundo temporário da página (camada isolada sem scripts).

A chave `GEMINI_API_KEY` é cadastrada como segredo nas variáveis de ambiente da Vercel, com acesso às Functions. Nunca deve ser incluída no Git ou no frontend. O modelo padrão é `gemini-3.5-flash-lite` e pode ser alterado com a variável opcional `GEMINI_MODEL`.

O limite de três solicitações por minuto por IP na Vercel reduz abuso, mas não é um limite global de consumo. O Google e as plataformas de hospedagem possuem cotas próprias; os níveis gratuitos podem mudar. As descrições são enviadas ao Google e podem ser utilizadas para melhorar seus serviços no nível gratuito. Não envie informações pessoais ou confidenciais.

## Desenvolvimento local

Requisitos: Node.js 22 e uma chave própria da Gemini API para geração real.

- Clone o repositório com `git clone https://github.com/MoacirK/spc-fundo-magico.git` e entre na pasta com `cd spc-fundo-magico`.
- Execute `node --test tests/generate.test.mjs` para testar o backend com respostas simuladas (sem gastar cota).
- Execute `node scripts/build.mjs` para preparar a pasta estática `public/`.
- Para executar o backend localmente, configure `GEMINI_API_KEY` no ambiente local (nunca no Git) e use `npx netlify-cli dev`. Para apenas visualizar a interface e os exemplos sem IA, use `python3 -m http.server 8000`.

A antiga página GitHub Pages continua oferecendo exemplos e um link para a versão Netlify, pois não executa funções serverless.

## Estrutura

- `index.html` e `SRC/`: interface, estilos e fundo dinâmico.
- `netlify/functions/generate.mjs`: lógica principal do backend e integração segura com a API, usada pela Netlify.
- `api/generate.mjs` e `vercel.json`: adaptador da Vercel que reutiliza a mesma lógica e configuração de deploy.
- `netlify.toml`: configuração de deploy da Netlify.
- `scripts/build.mjs`: prepara exclusivamente os arquivos públicos.
- `tests/generate.test.mjs`: testes automatizados.
- `docs/fundo-magico.png`: captura da aplicação.
- `README.md` e `README.pt-BR.md`: documentação em inglês e português.

Revise o código HTML e CSS gerado antes de utilizá-lo em outros projetos.
