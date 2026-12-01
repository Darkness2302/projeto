Panela Quente — Sistema de Gerenciamento de Restaurante

Sobre o projeto

O Panela Quente é um sistema web desenvolvido para auxiliar no gerenciamento das atividades de um restaurante, reunindo funcionalidades administrativas e operacionais em uma única plataforma.

O projeto busca facilitar a organização de informações, o gerenciamento de produtos, pedidos, estoque, fornecedores e funcionários, além de oferecer diferentes níveis de acesso conforme as responsabilidades dos usuários.

O sistema foi desenvolvido como parte de um projeto acadêmico, com o objetivo de aplicar conhecimentos de programação web, banco de dados, organização de sistemas e integração de APIs.

Funcionalidades

Autenticação e controle de acesso

• Tela de login para acesso ao sistema.
• Controle de sessões dos usuários.
• Encerramento de sessão (logout).
• Diferenciação de permissões conforme o perfil de acesso.
• Cadastro de usuários feito pelo gerente, diretamente no banco de dados (SQL).
• Três perfis de acesso: cliente (cardápio e pedidos), garçom (estoque e pedidos) e gerente (acesso a todas as telas).

Gerenciamento de produtos

• Cadastro e edição de produtos.
• Consulta dos produtos cadastrados.
• Organização de produtos por categorias.
• Gerenciamento das informações dos produtos.

Gerenciamento de pedidos

• Registro e acompanhamento de pedidos.
• Associação dos produtos aos pedidos.
• Armazenamento das informações e dos valores dos pedidos.
• Organização dos pedidos realizados.

Controle de estoque

• Registro e acompanhamento de movimentações.
• Controle das entradas de mercadorias.
• Consulta das informações relacionadas ao estoque.

Gerenciamento de fornecedores

• Cadastro e edição de fornecedores.
• Registro de CPF, nome, produtos fornecidos e informações de recebimento.
• Cadastro de endereço por meio do CEP.
• Consulta automática de endereço utilizando a API ViaCEP.
• Gerenciamento dos fornecedores cadastrados.

Gerenciamento de funcionários

• Cadastro e edição de funcionários.
• Registro de CPF, nome, cargo e localidade.
• Definição de horários de expediente.
• Gerenciamento de cargos.
• Consulta automática de endereço utilizando a API ViaCEP.

Integração com a API ViaCEP

O sistema utiliza a API pública ViaCEP para facilitar o preenchimento dos endereços nos formulários de fornecedores e funcionários.

Ao digitar um CEP de oito números no campo Lugar, o sistema realiza uma consulta à API e substitui o CEP pelo endereço retornado, incluindo, quando disponíveis:

• Logradouro;
• Bairro;
• Município;
• Estado (UF).

A integração é realizada por JavaScript, por meio de requisições à API ViaCEP.

Site oficial: https://viacep.com.br/

Tecnologias utilizadas

Tecnologia
Utilização
PHP
Lógica de funcionamento e processamento do sistema.
MySQL
Armazenamento e gerenciamento dos dados.
HTML5
Estrutura das páginas.
CSS3
Estilização e organização visual.
JavaScript
Interatividade e funcionalidades dinâmicas.
ViaCEP API
Consulta automática de endereços por CEP.

Estrutura do projeto

O sistema utiliza uma organização baseada na separação de responsabilidades entre as partes da aplicação:

• config/ — configurações gerais, incluindo a conexão com o banco de dados.
• controllers/ — processamento das ações e comunicação entre as páginas e os modelos.
• models/ — operações e consultas relacionadas ao banco de dados.
• views/ — páginas e interfaces apresentadas aos usuários.
• public/ — arquivos públicos, como folhas de estilo, scripts JavaScript e imagens.
• index.php — ponto de entrada e direcionamento das funcionalidades da aplicação.

Banco de dados

O projeto utiliza o MySQL para armazenar as informações necessárias ao funcionamento do sistema.

O banco de dados reúne informações relacionadas aos usuários, produtos, categorias, pedidos, estoque, fornecedores, funcionários e cargos.

A comunicação entre o sistema e o banco de dados é realizada por meio de PHP e PDO.

Instalação e configuração

Para executar o projeto em um ambiente local (inclusive sem internet), siga os passos:

1. Baixe ou clone este repositório.
2. Instale o XAMPP (ou outro servidor com PHP 8 ou superior e MySQL/MariaDB).
3. Inicie o Apache e o MySQL pelo painel do XAMPP.
4. Acesse o phpMyAdmin (http://localhost/phpmyadmin) e crie um banco de dados chamado projetorrgi51, com a codificação utf8mb4_general_ci.
5. Selecione o banco criado, vá em Importar e escolha o arquivo Arquivos importantes/if0_43312158_projetorrgi51.sql.
6. Copie a pasta projetobernardolohana para o diretório htdocs do XAMPP.
7. Acesse http://localhost/projetobernardolohana/ no navegador.

Configuração do banco de dados

A pasta projetobernardolohana já vem configurada para o ambiente local no arquivo config/db.php:

• Host: localhost
• Banco: projetorrgi51
• Usuário: root
• Senha: vazia (padrão do XAMPP)

Se o seu MySQL usar outro usuário, senha ou nome de banco, altere esses valores no config/db.php.

Cadastro de usuários

Não há botão de cadastro na tela de login: os usuários são criados pelo gerente, diretamente no banco de dados.

1. Gere o hash da senha (o sistema não aceita senha em texto puro). Com o XAMPP, abra o terminal na pasta do PHP e execute:
php -r "echo password_hash('SENHA_DO_USUARIO', PASSWORD_DEFAULT);"
2. No phpMyAdmin, abra a aba SQL do banco projetorrgi51 e execute:
INSERT INTO usuario (nome, email, senha, perfil, ativo)
VALUES ('Nome do usuário', 'email@exemplo.com', 'HASH_GERADO', 'cliente', 1);

O campo perfil aceita apenas gerente, garçom (com cedilha) ou cliente. Para desativar um usuário, altere ativo para 0.

Observações sobre o uso offline

• Sem internet, as fontes do Google não carregam (o sistema usa a fonte padrão do computador) e o preenchimento automático de endereço pelo CEP (ViaCEP) não funciona. O restante do sistema funciona normalmente.
• O banco importado já contém usuários com perfil de gerente, que podem entrar no sistema normalmente.

Hospedagem

O projeto também pode ser disponibilizado em uma hospedagem com suporte a PHP e MySQL, desde que os arquivos estejam organizados corretamente e as configurações de conexão com o banco de dados sejam ajustadas para o ambiente utilizado.

Objetivo acadêmico

O desenvolvimento do Panela Quente permitiu colocar em prática conceitos de desenvolvimento web, programação em PHP, integração com banco de dados MySQL, criação de interfaces com HTML e CSS, utilização de JavaScript e consumo de APIs externas.

O projeto foi elaborado com foco na organização e no gerenciamento das atividades de um restaurante, reunindo diferentes funcionalidades em uma aplicação web.

Panela Quente — Sistema Web de Gerenciamento de Restaurante.
