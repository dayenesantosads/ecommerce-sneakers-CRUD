## 📌 Projeto E-commerce Sneakers - Versão React com CRUD

### 📖 Sobre o Projeto

Este projeto consiste na evolução e refatoração do site de e-commerce da **Sneakers Store**. A aplicação foi portada de uma estrutura estática em HTML/CSS para a biblioteca **React.js**, transformando o site em uma SPA (Single Page Application) dinâmica e reativa.

O grande diferencial desta versão é a implementação de um painel administrativo que permite o gerenciamento completo do catálogo de produtos (tênis) em tempo real, sem a necessidade de recarregar a página, além de contar com persistência de dados.

### 🎯 Objetivo

* Migrar a estrutura anterior de HTML/CSS para componentes reutilizáveis em **React (JSX)**.
* Criar um **CRUD completo** (Create, Read, Update, Delete) para o tipo de produto (Sneakers).
* Implementar uma opção para **cadastrar** novos produtos via formulário modal.
* Implementar uma **listagem de produtos** com opções funcionais de **editar** e **excluir**.
* Garantir a **persistência dos dados** utilizando a Web Storage API do navegador.

### 🛠️ Tecnologias Utilizadas

* **React.js (v18+)** (Componentização e controle de estados reativos)
* **JSX** (Sintaxe declarativa para os componentes)
* **Hooks (`useState` e `useEffect`)** (Gerenciamento de estado e ciclo de vida)
* **LocalStorage** (Persistência dos dados do CRUD no navegador)
* **CSS3 Moderno** (Uso de variáveis globais `:root` e suporte nativo a **Tema Escuro / Dark Mode**)
* **Vite** (Ferramenta de build e servidor local ultra-rápido)

### 🧩 Estrutura do Projeto

A aplicação agora é unificada em uma única página que gerencia a exibição dos componentes de forma condicional:

* **Header (`Header.jsx`):** Menu superior reativo com botões para navegação instantânea.
* **Página Inicial (`Home.jsx`):** Traz os dois primeiros produtos em destaque e a notícia sobre o mercado de sneakers no Brasil.
* **Produtos (`ProductList.jsx` & `ProductCard.jsx`):** Lista geral que exibe todos os tênis cadastrados no sistema, contendo os botões administrativos de **Editar** e **Excluir** em cada card.
* **Formulário de Produto (`ProductForm.jsx`):** Janela híbrida (Modal) usada tanto para a criação de um novo produto quanto para a edição de um existente.
* **Carrinho:** Mantém a estrutura visual de simulação do carrinho do projeto inicial.
* **Contato:** Formulário de "Fale Conosco" visual integrado ao layout do app.
* **Footer (`Footer.jsx`):** Rodapé unificado com as informações da desenvolvedora.

### 🎨 Funcionalidades do CRUD

* **Cadastrar (+ Novo Produto):** Abre um modal para preenchimento de Nome, Preço, Link de Imagem e Descrição.
* **Listar:** Atualiza a vitrine de produtos e a página inicial automaticamente assim que um dado é alterado.
* **Editar:** Captura os dados atuais do tênis escolhido, preenche o formulário e salva as alterações no estado global.
* **Excluir:** Remove o item da lista após uma caixa de diálogo confirmar a ação com o usuário (`window.confirm`).

---
### ▶️ Como Executar o Projeto

1. Faça o download ou clone este repositório:
```bash
  git clone https://github.com/dayenesantosads/ecommerce-sneakers-CRUD
``` 

2. Abra o terminal na pasta do projeto
```bash
  cd ecommerce-snearkers
```
3. Instale as dependências do React/Vite:
```bash
  npm install
```
4. Execute o projeto em ambiente de desenvolvimento:
```bash
  npm run dev
```
5. Abra o link gerado no terminal (geralmente http://localhost:5173) em qualquer navegador.
   
 
### 📌 Observações

- Os dados cadastrados ficam salvos no LocalStorage do seu navegador, ou seja, se você fechar a aba ou atualizar a página, os tênis novos que você criou continuarão lá.

- O foco do projeto continua sendo o desenvolvimento front-end e o aprendizado de arquitetura de componentes e estados no React.****
---
### 📚 Aprendizados

Durante o desenvolvimento desta etapa, foi possível praticar:

- Componentização e passagem de propriedades (Props) no React.

- Gerenciamento de estados complexos e fluxo de dados unidirecional.

- Manipulação avançada de arrays em JavaScript (map e filter) para atualizar interfaces.

- Sincronização de efeitos colaterais com o hook useEffect.
---
    
### 👩‍💻 Autor(a)

    Aluna: Dayene dos Santos Rosa
    Matrícula: 202451058657 | Turma: GNP0542 - 3002
    Professor: ADRIANO FIRMO DE PAIVA
