# Aplicação Web Node.js com Docker

## Objetivo da Aplicação
Esta aplicação consiste em um servidor web simples construído em Node.js. O objetivo é demonstrar o empacotamento, a distribuição e o isolamento de software utilizando contêineres Docker. Quando acessada, a aplicação retorna a data e hora local do sistema no formato JSON e gera um arquivo interno `data.json` com essa mesma informação.

## Como construir a imagem Docker
Certifique-se de que o Docker Desktop esteja em execução. Abra o seu terminal, navegue até a pasta raiz do projeto e execute o comando abaixo para construir a imagem:

    docker build -t node-docker-app .

## Como executar o contêiner
Após a construção da imagem, inicie o contêiner mapeando a porta 3000 da sua máquina local para a porta 3000 do contêiner:

    docker run -d -p 3000:3000 --name aplicativozinho node-docker-app

## Como testar a aplicação
Com o contêiner em execução, abra o navegador de sua preferência e acesse o endereço:
`http://localhost:3000`

O resultado esperado será uma resposta em formato JSON semelhante ao exemplo abaixo:

    {
      "timedate": "2026-06-14T19:28:00-03:00"
    }

Além da resposta web, um arquivo chamado `data.json` é automaticamente gerado e atualizado no diretório de trabalho interno do contêiner a cada requisição.