# sistema-estoque-simples-vaga-estagio-etj-beatriz
Criação de uma interface (front-end) em React de um sistema simples de estoque, consumindo dados fictícios (mock API).

![imagem-do-sistema](image.png)

## Funcionalidades

O sistema permite realizar as quatro operações básicas de um sistema de dados (CRUD):
* **Create (Cadastrar):** Adicionar novos produtos com nome, categoria, quantidade e preço.
* **Read (Listar):** Visualizar a lista de produtos atualizada.
* **Update (Editar):** Alterar informações de um produto já existente através de um modal de manutenção.
* **Delete (Excluir):** Remover produtos do estoque com confirmação de segurança.

## Tecnologias Utilizadas

* **React** (useState, useEffect, Props).
* **JavaScript** (Async/Await, Filter, Map).
* **MockAPI** Utilizado para simular um back-end e persistir os dados na nuvem.

## O que eu aprendi neste projeto?

Como iniciante em desenvolvimento Web, este projeto foi fundamental para eu entender:
1.  Como o `useState` gerencia o que aparece na tela.
2.  Como o `useEffect` controla as requisições para a API.
3.  O uso de `Props` para enviar dados e funções entre pai e filho.
4.  Como usar o `fetch` para realizar operações assíncronas (GET, POST, PUT e DELETE).

## Como rodar o projeto localmente

* ### Pré-requisitos

Antes de começar, certifique-se de ter instalado:
* [Node.js](https://nodejs.org/)
* [Git](https://git-scm.com/)


1. Clone este repositório:
   ``` git clone https://github.com/beatrizandresina/sistema-estoque-simples-vaga-estagio-etj-beatriz.git ```


2. Entre na pasta do projeto:
``` cd sistema-estoque-simples-vaga-estagio-etj-beatriz ```


3. Instale as dependências do Node.js:
``` npm install ```


4. Inicie o servidor de desenvolvimento:
``` npm start ```


5. O projeto abrirá automaticamente no seu navegador no endereço `http://localhost:3000`.

---

*Este projeto utiliza o MockAPI para fins de estudo. O link da API está incluso no código para facilitar a visualização das funcionalidades.*

---