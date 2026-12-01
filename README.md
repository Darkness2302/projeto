<div align="center">

<img src="projetobernardolohana/public/uploads/img/logo-panela-quente.png" alt="Logo Panela Quente" width="140">

# 🍲 Panela Quente

### Sistema web de gerenciamento de restaurante

![PHP](https://img.shields.io/badge/PHP-8%2B-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-MariaDB-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

*Produtos, pedidos, estoque, fornecedores e funcionários em uma única plataforma.*

</div>

---

## 📑 Sumário

- [📖 Sobre o projeto](#-sobre-o-projeto)
- [✨ Funcionalidades](#-funcionalidades)
- [🔐 Perfis de acesso](#-perfis-de-acesso)
- [📍 Integração com a API ViaCEP](#-integração-com-a-api-viacep)
- [🛠️ Tecnologias utilizadas](#️-tecnologias-utilizadas)
- [🗂️ Estrutura do projeto](#️-estrutura-do-projeto)
- [🗄️ Banco de dados](#️-banco-de-dados)
- [🚀 Instalação e configuração](#-instalação-e-configuração)
- [🌐 Hospedagem](#-hospedagem)
- [🎓 Objetivo acadêmico](#-objetivo-acadêmico)

---

## 📖 Sobre o projeto

O **Panela Quente** é um sistema web desenvolvido para auxiliar no gerenciamento das atividades de um restaurante, reunindo funcionalidades administrativas e operacionais em uma única plataforma.

O projeto busca facilitar a organização de informações, o gerenciamento de produtos, pedidos, estoque, fornecedores e funcionários, além de oferecer diferentes níveis de acesso conforme as responsabilidades dos usuários.

> 🎓 O sistema foi desenvolvido como parte de um projeto acadêmico, com o objetivo de aplicar conhecimentos de programação web, banco de dados, organização de sistemas e integração de APIs.

---

## ✨ Funcionalidades

### 🔑 Autenticação e controle de acesso
- Tela de login para acesso ao sistema.
- Controle de sessões dos usuários e encerramento de sessão (logout).
- Diferenciação de permissões conforme o perfil de acesso.
- Cadastro de usuários feito pelo gerente, diretamente no banco de dados (SQL).

### 🍽️ Gerenciamento de produtos
- Cadastro e edição de produtos.
- Consulta dos produtos cadastrados.
- Organização de produtos por categorias.
- Gerenciamento das informações dos produtos.

### 🧾 Gerenciamento de pedidos
- Registro e acompanhamento de pedidos.
- Associação dos produtos aos pedidos.
- Armazenamento das informações e dos valores dos pedidos.
- Organização dos pedidos realizados.

### 📦 Controle de estoque
- Registro e acompanhamento de movimentações.
- Controle das entradas de mercadorias.
- Consulta das informações relacionadas ao estoque.

### 🚚 Gerenciamento de fornecedores
- Cadastro e edição de fornecedores.
- Registro de CPF, nome, produtos fornecidos e informações de recebimento.
- Cadastro de endereço por meio do CEP, com consulta automática pela API ViaCEP.
- Gerenciamento dos fornecedores cadastrados.

### 👨‍🍳 Gerenciamento de funcionários
- Cadastro e edição de funcionários.
- Registro de CPF, nome, cargo e localidade.
- Definição de horários de expediente.
- Gerenciamento de cargos.
- Consulta automática de endereço pela API ViaCEP.

---

## 🔐 Perfis de acesso

| Perfil | O que pode acessar |
|:---:|---|
| 🛒 **Cliente** | Cardápio, carrinho e seus próprios pedidos |
| 🍴 **Garçom** | Estoque, movimentações e pedidos |
| 👑 **Gerente** | Todas as telas, incluindo fornecedores, funcionários e categorias |

---

## 📍 Integração com a API ViaCEP

O sistema utiliza a API pública **ViaCEP** para facilitar o preenchimento dos endereços nos formulários de fornecedores e funcionários.

Ao digitar um CEP de oito números no campo **Lugar**, o sistema consulta a API e substitui o CEP pelo endereço retornado, incluindo, quando disponíveis:

- 🏠 Logradouro
- 🏘️ Bairro
- 🏙️ Município
- 🗺️ Estado (UF)

A integração é realizada por JavaScript, por meio de requisições à API ViaCEP.

🔗 Site oficial: https://viacep.com.br/

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Utilização |
|:---|---|
| 🐘 **PHP** | Lógica de funcionamento e processamento do sistema |
| 🐬 **MySQL** | Armazenamento e gerenciamento dos dados |
| 🧱 **HTML5** | Estrutura das páginas |
| 🎨 **CSS3** | Estilização e organização visual |
| ⚡ **JavaScript** | Interatividade e funcionalidades dinâmicas |
| 📍 **ViaCEP API** | Consulta automática de endereços por CEP |

---

## 🗂️ Estrutura do projeto

O sistema utiliza uma organização baseada na separação de responsabilidades entre as partes da aplicação:

| Pasta / arquivo | Função |
|:---|---|
| ⚙️ `config/` | Configurações gerais, incluindo a conexão com o banco de dados |
| 🎮 `controllers/` | Processamento das ações e comunicação entre as páginas e os modelos |
| 🧩 `models/` | Operações e consultas relacionadas ao banco de dados |
| 🖼️ `views/` | Páginas e interfaces apresentadas aos usuários |
| 🌍 `public/` | Arquivos públicos: folhas de estilo, scripts JavaScript e imagens |
| 🚪 `index.php` | Ponto de entrada e direcionamento das funcionalidades |

---

## 🗄️ Banco de dados

O projeto utiliza o MySQL para armazenar as informações necessárias ao funcionamento do sistema.

O banco de dados reúne informações relacionadas aos usuários, produtos, categorias, pedidos, estoque, fornecedores, funcionários e cargos. A comunicação entre o sistema e o banco é realizada por meio de PHP e PDO.

---

## 🚀 Instalação e configuração

Para executar o projeto em um ambiente local (inclusive sem internet), siga os passos:

1. 📥 Baixe ou clone este repositório.
2. 💻 Instale o **XAMPP** (ou outro servidor com **PHP 8 ou superior** e MySQL/MariaDB).
3. ▶️ Inicie o **Apache** e o **MySQL** pelo painel do XAMPP.
4. 🗄️ Acesse o **phpMyAdmin** (`http://localhost/phpmyadmin`) e crie um banco chamado `projetorrgi51`, com a codificação `utf8mb4_general_ci`.
5. 📤 Selecione o banco criado, vá em **Importar** e escolha o arquivo `Arquivos importantes/if0_43312158_projetorrgi51.sql`.
6. 📂 Copie a pasta `projetobernardolohana` para o diretório `htdocs` do XAMPP.
7. 🌐 Acesse `http://localhost/projetobernardolohana/` no navegador.

### ⚙️ Configuração do banco de dados

A pasta `projetobernardolohana` já vem configurada para o ambiente local no arquivo `config/db.php`:

| Item | Valor |
|:---|:---|
| Host | `localhost` |
| Banco | `projetorrgi51` |
| Usuário | `root` |
| Senha | *(vazia — padrão do XAMPP)* |

> 💡 Se o seu MySQL usar outro usuário, senha ou nome de banco, altere esses valores no `config/db.php`.

### 👤 Cadastro de usuários

Não há botão de cadastro na tela de login: os usuários são criados pelo gerente, diretamente no banco de dados.

**1.** Gere o hash da senha (o sistema não aceita senha em texto puro). Com o XAMPP, abra o terminal na pasta do PHP e execute:

```bash
php -r "echo password_hash('SENHA_DO_USUARIO', PASSWORD_DEFAULT);"
```

**2.** No phpMyAdmin, abra a aba **SQL** do banco `projetorrgi51` e execute:

```sql
INSERT INTO usuario (nome, email, senha, perfil, ativo)
VALUES ('Nome do usuário', 'email@exemplo.com', 'HASH_GERADO', 'cliente', 1);
```

> ⚠️ O campo `perfil` aceita apenas `gerente`, `garçom` (com cedilha) ou `cliente`. Para desativar um usuário, altere `ativo` para `0`.

### 📴 Observações sobre o uso offline

- Sem internet, as fontes do Google não carregam (o sistema usa a fonte padrão do computador) e o preenchimento automático de endereço pelo CEP (ViaCEP) não funciona. O restante do sistema funciona normalmente.
- O banco importado já contém usuários com perfil de gerente, que podem entrar no sistema normalmente.

---

## 🌐 Hospedagem

O projeto também pode ser disponibilizado em uma hospedagem com suporte a PHP e MySQL, desde que os arquivos estejam organizados corretamente e as configurações de conexão com o banco de dados sejam ajustadas para o ambiente utilizado.

---

## 🎓 Objetivo acadêmico

O desenvolvimento do Panela Quente permitiu colocar em prática conceitos de desenvolvimento web, programação em PHP, integração com banco de dados MySQL, criação de interfaces com HTML e CSS, utilização de JavaScript e consumo de APIs externas.

O projeto foi elaborado com foco na organização e no gerenciamento das atividades de um restaurante, reunindo diferentes funcionalidades em uma aplicação web.

---

<div align="center">

**🍲 Panela Quente — Sistema Web de Gerenciamento de Restaurante**

</div>
