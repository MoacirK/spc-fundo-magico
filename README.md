# Fundo Mágico

Projeto web que transforma descrições em backgrounds criativos com inteligência artificial. Basta descrever o fundo desejado para visualizar o resultado e obter os códigos HTML e CSS.

## Demonstração

[Acessar o Fundo Mágico no GitHub Pages](https://moacirk.github.io/spc-fundo-magico/)

## Tecnologias

- HTML5
- CSS3
- JavaScript
- [Puter.js](https://docs.puter.com/AI/chat/)

## Como utilizar

1. Abra a demonstração ou sirva os arquivos localmente (por exemplo, com `python3 -m http.server 8000` na raiz do projeto e acesse `http://localhost:8000`).
2. Escreva uma descrição, como "Um céu noturno com estrelas e um gradiente roxo".
3. Clique em **Gerar Background Mágico**.
4. Se solicitado, entre na sua conta Puter.
5. Confira a prévia e copie os códigos HTML e CSS.

É necessário ter conexão com a internet. O Puter utiliza o modelo [User-Pays](https://docs.puter.com/user-pays-model/): cada usuário utiliza os recursos da própria conta, sujeitos às condições, limites e eventuais cobranças do serviço. Não é necessário configurar uma chave de API do desenvolvedor no projeto. A descrição é enviada ao Puter para processamento; evite informar dados pessoais ou confidenciais.

## Atualização da integração — dezembro de 2026

Quando desenvolvi o Fundo Mágico, utilizei o n8n para intermediar a comunicação com a inteligência artificial. Com o encerramento dos créditos da integração anterior, o webhook deixou de funcionar e o projeto não conseguia mais gerar backgrounds.

Ao revisar meus projetos para o portfólio, optei por substituir essa integração pelo Puter.js. Dessa forma, a aplicação consegue fazer a solicitação à IA diretamente pelo navegador, sem depender do meu fluxo antigo no n8n ou de um servidor próprio.

Nesta atualização, mantive a proposta original e a interface do projeto. Também foram adicionados tratamento de erros, validação da resposta em JSON, bloqueio de solicitações duplicadas e uma prévia isolada em iframe para que o código gerado não interfira na página principal.

O objetivo foi recuperar a funcionalidade do projeto e simplificar sua manutenção, mantendo a hospedagem estática no GitHub Pages.

## Estrutura

- `index.html`: interface e carregamento do Puter.js.
- `SRC/js/index.js`: integração com IA, validação e visualização.
- `SRC/CSS/`: estilos e responsividade originais.

## Observação

O HTML e o CSS gerados devem ser revisados antes de serem utilizados em outros projetos.
