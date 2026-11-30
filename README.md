# Panela Quente — Sistema de Gerenciamento de Restaurante

## Sobre o projeto

O **Panela Quente** é um sistema web desenvolvido para auxiliar no gerenciamento das atividades de um restaurante, reunindo funcionalidades administrativas e operacionais em uma única plataforma.

O projeto busca facilitar a organização de informações, o gerenciamento de produtos, pedidos, estoque, fornecedores e funcionários, além de oferecer diferentes níveis de acesso conforme as responsabilidades dos usuários.

O sistema foi desenvolvido como parte de um projeto acadêmico, com o objetivo de aplicar conhecimentos de programação web, banco de dados, organização de sistemas e integração de APIs.

## Funcionalidades

### Autenticação e controle de acesso
- Tela de login para acesso ao sistema.
- Controle de sessões dos usuários.
- Encerramento de sessão (logout).
- Diferenciação de permissões conforme o perfil de acesso.
- Cadastro de novos usuários com perfil padrão de garçom.

### Gerenciamento de produtos
- Cadastro e edição de produtos.
- Consulta dos produtos cadastrados.
- Organização de produtos por categorias.
- Gerenciamento das informações dos produtos.

### Gerenciamento de pedidos
- Registro e acompanhamento de pedidos.
- Associação dos produtos aos pedidos.
- Armazenamento das informações e dos valores dos pedidos.
- Organização dos pedidos realizados.

### Controle de estoque
- Registro e acompanhamento de movimentações.
- Controle das entradas de mercadorias.
- Consulta das informações relacionadas ao estoque.

### Gerenciamento de fornecedores
- Cadastro e edição de fornecedores.
- Registro de CPF, nome, produtos fornecidos e informações de recebimento.
- Cadastro de endereço por meio do CEP.
- Consulta automática de endereço utilizando a API ViaCEP.
- Gerenciamento dos fornecedores cadastrados.

### Gerenciamento de funcionários
- Cadastro e edição de funcionários.
- Registro de CPF, nome, cargo e localidade.
- Definição de horários de expediente.
- Gerenciamento de cargos.
- Consulta automática de endereço utilizando a API ViaCEP.

## Integração com a API ViaCEP

O sistema utiliza a API pública **ViaCEP** para facilitar o preenchimento dos endereços nos formulários de fornecedores e funcionários.

Ao digitar um CEP de oito números no campo **Lugar**, o sistema realiza uma consulta à API e substitui o CEP pelo endereço retornado, incluindo, quando disponíveis:

- Logradouro;
- Bairro;
- Município;
- Estado (UF).

A integração é realizada por JavaScript, por meio de requisições à API ViaCEP.

Site oficial: https://viacep.com.br/

## Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| PHP | Lógica de funcionamento e processamento do sistema. |
| MySQL | Armazenamento e gerenciamento dos dados. |
| HTML5 | Estrutura das páginas. |
| CSS3 | Estilização e organização visual. |
| JavaScript | Interatividade e funcionalidades dinâmicas. |
| ViaCEP API | Consulta automática de endereços por CEP. |

## Estrutura do projeto

O sistema utiliza uma organização baseada na separação de responsabilidades entre as partes da aplicação:

- **config/** — configurações gerais, incluindo a conexão com o banco de dados.
- **controllers/** — processamento das ações e comunicação entre as páginas e os modelos.
- **models/** — operações e consultas relacionadas ao banco de dados.
- **views/** — páginas e interfaces apresentadas aos usuários.
- **public/** — arquivos públicos, como folhas de estilo, scripts JavaScript e imagens.
- **index.php** — ponto de entrada e direcionamento das funcionalidades da aplicação.

## Banco de dados

O projeto utiliza o MySQL para armazenar as informações necessárias ao funcionamento do sistema.

O banco de dados reúne informações relacionadas aos usuários, produtos, categorias, pedidos, estoque, fornecedores, funcionários e cargos.

A comunicação entre o sistema e o banco de dados é realizada por meio de PHP e PDO.

## Instalação e configuração

Para executar o projeto em um ambiente local, siga os passos:

1. Baixe ou clone este repositório.
2. Instale e configure um ambiente de servidor com suporte a PHP e MySQL, como XAMPP.
3. Inicie o servidor Apache e o MySQL.
4. Crie o banco de dados que será utilizado pelo sistema.
5. Importe o arquivo `.sql` disponibilizado no projeto.
6. Configure os dados de conexão com o banco de dados no arquivo `config/db.php`.
7. Coloque os arquivos do projeto no diretório público do servidor.
8. Acesse o sistema pelo navegador utilizando o endereço local correspondente.

### Configuração do banco de dados

Confira se as informações de conexão no arquivo `config/db.php` correspondem às configurações do seu ambiente:

- Host do banco de dados;
- Nome do banco de dados;
- Usuário;
- Senha.

Em ambientes de hospedagem, utilize os dados de conexão fornecidos pelo serviço de hospedagem.

## Hospedagem

O projeto também pode ser disponibilizado em uma hospedagem com suporte a PHP e MySQL, desde que os arquivos estejam organizados corretamente e as configurações de conexão com o banco de dados sejam ajustadas para o ambiente utilizado.

## Objetivo acadêmico

O desenvolvimento do Panela Quente permitiu colocar em prática conceitos de desenvolvimento web, programação em PHP, integração com banco de dados MySQL, criação de interfaces com HTML e CSS, utilização de JavaScript e consumo de APIs externas.

O projeto foi elaborado com foco na organização e no gerenciamento das atividades de um restaurante, reunindo diferentes funcionalidades em uma aplicação web.

---

**Panela Quente — Sistema Web de Gerenciamento de Restaurante.**
