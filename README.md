

# Sistema de Gerenciamento de Itens (CRUD)

## 1. Visão Geral

Este projeto consiste em uma aplicação Full Stack para o gerenciamento de itens, implementando as quatro operações fundamentais de um banco de dados: Criar, Ler, Atualizar e Deletar (CRUD).

O sistema é composto por:
-   Um **backend** robusto desenvolvido em Node.js com Express.js, responsável por toda a lógica de negócio e comunicação com o banco de dados através de uma API RESTful.
-   Um **frontend** desenvolvido com HTML, CSS e JavaScript puros, que consome a API do backend para fornecer uma interface de usuário interativa para a manipulação dos dados.

O principal objetivo deste projeto é demonstrar uma arquitetura de software bem definida e desacoplada no backend, facilitando a manutenção, escalabilidade e compreensão do código.

## 2. Arquitetura do Backend

O backend foi estruturado em camadas de responsabilidade, um padrão de design que promove a separação de interesses e organiza o código de forma lógica e eficiente.

A seguir, a descrição de cada camada, da mais externa para a mais interna:

-   **Routes (`src/routes`)**: Camada responsável por definir os endpoints da API (as URLs). Cada rota está associada a um método HTTP (GET, POST, PUT, DELETE) e direciona a requisição para a função correspondente no `Controller`.

-   **Controller (`src/controller`)**: Atua como um intermediário entre as requisições HTTP e a lógica de negócio. Sua função é receber os dados da requisição, validar informações básicas e invocar os métodos apropriados na camada de `Service`. Ao final, formula a resposta HTTP (status e dados) e a envia de volta ao cliente.

-   **Service (`src/service`)**: Contém a lógica de negócio central da aplicação. Orquestra as operações, aplica regras e validações complexas, e decide quais dados precisam ser buscados ou persistidos. Esta camada chama os métodos do `Repository` para interagir com o banco de dados, mas não lida diretamente com as consultas.

-   **Repository (`src/repository`)**: Camada de acesso a dados. É o único local do sistema que interage diretamente com o banco de dados. Contém todas as consultas (seja SQL, NoSQL, ou de um ORM) necessárias para manipular os dados, abstraindo completamente a lógica do banco de dados do resto da aplicação.

-   **Config (`src/config`)**: Armazena as configurações da aplicação, como credenciais de banco de dados, portas de servidor e chaves de API. Separar a configuração do código permite que a aplicação seja facilmente adaptada para diferentes ambientes (desenvolvimento, produção) sem alterar a lógica.

## 3. Tecnologias Utilizadas

### Backend
-   **Node.js**: Ambiente de execução para JavaScript no lado do servidor.
-   **Express.js**: Framework para a construção da API REST.
-   **Nodemon**: Ferramenta de desenvolvimento para reiniciar o servidor automaticamente após alterações no código.

### Frontend
-   **HTML5**: Linguagem de marcação para a estrutura das páginas.
-   **CSS3**: Linguagem de estilização para o design da interface.
-   **JavaScript (Fetch API)**: Linguagem de programação para a interatividade e comunicação com o backend.

## 4. Pré-requisitos

Para executar este projeto em seu ambiente local, certifique-se de ter os seguintes softwares instalados:
-   **Node.js** (versão 14.x ou superior)
-   **npm** (geralmente instalado junto com o Node.js)

## 5. Instalação e Configuração

Siga os passos detalhados abaixo para configurar e executar o projeto.

**Passo 1: Clonar o Repositório**
``` bash
git clone https://github.com/MrMatheusMotta/EXERCICIO-BACKEND-MVC-MYSQL-CRUD.git
cd [nome-do-repositorio]
Passo 2: Instalar as Dependências do Backend
Execute o seguinte comando na raiz do projeto para instalar todas as bibliotecas listadas no package.json:

Bash

npm install
Passo 3: Configurar o Ambiente
A aplicação requer a configuração do banco de dados.

Navegue até a pasta src/config.

Provavelmente existe um arquivo de exemplo (ex: database.example.js ou similar). Crie uma cópia deste arquivo e renomeie-a para database.js (ou conforme a necessidade do projeto).

Abra o novo arquivo de configuração e preencha com as suas credenciais de banco de dados (host, usuário, senha, nome do banco, etc.).

6. Executando a Aplicação
Passo 1: Iniciar o Servidor Backend
Com as dependências instaladas e o ambiente configurado, inicie o servidor com o seguinte comando:

Bash

npm start
Nota: Verifique o arquivo package.json para confirmar o script de inicialização (start ou dev).

O servidor backend estará em execução no endereço: http://localhost:3005

Passo 2: Executar o Frontend
A interface do usuário está na pasta frontend/. Para visualizá-la corretamente, é recomendado servi-la através de um servidor web local.

Abra um novo terminal.

Navegue até a pasta do frontend:

Bash

cd frontend
Use o npx para iniciar um servidor simples (não requer instalação global):

Bash

npx serve
O terminal indicará o endereço local para acessar a aplicação (geralmente http://localhost:3000 ou http://localhost:5000). Abra este endereço em seu navegador.

7. Endpoints da API
O backend expõe os seguintes endpoints para manipulação de itens:

Método	Rota	Descrição
GET	/produtos	Retorna uma lista com todos os itens.
POST	/produtos	Adiciona um novo item ao banco de dados.
PUT	/produtos/:id	Atualiza os dados de um item específico.
DELETE	/produtos/:id	Remove um item específico do sistema.

Exportar para Sheets
8. Estrutura de Diretórios
.
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── node_modules/
│
├── src/
│   ├── config/
│   ├── controller/
│   ├── repository/
│   ├── routes/
│   └── service/
│
├── app.js
├── package-lock.json
├── package.json
├── README.md
└── server.js

9. Autor
Desenvolvido por Matheus Henrique Motta Ribeiro.