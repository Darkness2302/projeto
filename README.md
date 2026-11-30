# 🍲 Panela Quente

Sistema web de gerenciamento para restaurante, desenvolvido para integrar o atendimento ao cliente, gerenciamento de pedidos, controle de estoque e administração de produtos e funcionários.

## 📌 Sobre o projeto

O **Panela Quente** é um sistema web desenvolvido com o objetivo de facilitar a administração e o funcionamento de um restaurante, reunindo funcionalidades de atendimento, gerenciamento de produtos, controle de estoque e organização de pedidos em uma única plataforma.

O sistema possui diferentes perfis de acesso, permitindo que clientes, garçons e gerentes utilizem funcionalidades específicas de acordo com suas responsabilidades.

## 🚀 Funcionalidades

### 👤 Clientes
- Cadastro de clientes.
- Consulta de CEP por meio da API ViaCEP.
- Visualização do cardápio.
- Montagem e finalização de pedidos.
- Aplicação de desconto em pedidos com 7 ou mais itens.
- Consulta de pedidos realizados.

### 🍽️ Pedidos
- Registro e gerenciamento de pedidos.
- Armazenamento dos produtos, quantidades e valores.
- Cálculo de valores e descontos.
- Geração de comprovante interno do pedido.

### 📦 Controle de estoque
- Registro de entradas de mercadorias.
- Controle de movimentações de estoque.
- Consulta de movimentações.
- Acompanhamento da quantidade de produtos.
- Consulta de estoque e alertas.

### 🛠️ Gerenciamento
- Gerenciamento de produtos e suas variações.
- Gerenciamento de categorias.
- Gerenciamento de fornecedores.
- Gerenciamento de funcionários e cargos.

## 👥 Perfis de acesso

| Perfil | Funcionalidades |
|---|---|
| Cliente | Cadastro, consulta do cardápio, realização de pedidos e consulta de pedidos anteriores. |
| Garçom | Acesso ao sistema, registro de pedidos e funcionalidades operacionais. |
| Gerente | Gerenciamento de produtos, categorias, fornecedores, funcionários, cargos e operações administrativas. |

## 💻 Tecnologias utilizadas

- **PHP** — desenvolvimento da lógica e funcionalidades do sistema.
- **MySQL** — armazenamento e gerenciamento dos dados.
- **HTML5** — estruturação das páginas.
- **CSS3** — estilização e layout.
- **JavaScript** — funcionalidades interativas.
- **ViaCEP API** — consulta e preenchimento de informações de endereço a partir do CEP.

## 🗄️ Banco de dados

O banco de dados utilizado no projeto possui tabelas destinadas ao armazenamento e gerenciamento de:

- Usuários;
- Produtos;
- Variações de produtos;
- Categorias;
- Pedidos;
- Entradas e movimentações de mercadorias;
- Fornecedores;
- Funcionários;
- Cargos.

## ⚙️ Instalação e configuração

1. Faça o download ou clone este repositório.
2. Configure um servidor compatível com PHP e MySQL.
3. Importe o arquivo SQL do projeto para o banco de dados.
4. Configure as credenciais de conexão com o banco de dados no arquivo correspondente do projeto.
5. Disponibilize os arquivos na pasta pública do servidor.
6. Acesse o sistema pelo navegador.

## 🌐 APIs utilizadas

### ViaCEP
Utilizada para consultar informações de endereço a partir do CEP informado, facilitando o preenchimento de formulários.

Site: https://viacep.com.br/

## 📚 Projeto acadêmico

Este projeto foi desenvolvido como parte de um trabalho acadêmico, com o propósito de aplicar conhecimentos de desenvolvimento web, banco de dados, organização de sistemas e integração de APIs.

---

**Panela Quente — Sistema de gerenciamento de restaurante.**
