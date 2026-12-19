# Rolezin — Plataforma de Conexão Cultural da Cidade

Rolezin é uma aplicação web desenvolvida com o objetivo de centralizar e democratizar o acesso à programação cultural da cidade.

A plataforma conecta moradores antigos, novos moradores, turistas, artistas e produtores culturais, reunindo eventos (festas, teatro, palestras, lançamentos de livros, sarau e esportes) e um fórum da comunidade em um único lugar.

---

## Problema Resolvido e Objetivo.

*Problema identificado*: A informação sobre eventos culturais costuma estar fragmentada em redes sociais e grupos fechados, gerando isolamento para novos moradores e dificuldade de divulgação para pequenos produtores culturais.
 
*Objetivo*: Oferecer uma plataforma simples, responsiva e centralizada onde usuários possam descobrir, filtrar e favoritar eventos, tirar dúvidas com organizadores e interagir em um fórum comunitário.

*Público-alvo*: Novos moradores, moradores antigos, turistas, produtores culturais, empresas e espaços culturais.

---

## Tecnologias Utilizadas

| Tecnologia | Finalidade |

| **HTML5** | Estrutura semântica das páginas da interface web |

| **CSS3** | Estilização responsiva e identidade visual (`#000000`, `#54BEF3`, `#A8DDF7` e fonte `Share Tech Mono`) |

| **JavaScript** | Lógica do sistema, filtros dinâmicos, regras de negócio e persistência local no MVP (`localStorage`) |

| **MySQL** | Modelagem e persistência do banco de dados relacional (`database/rolezin.sql`) |

| **Git** | Controle de versão e registro do histórico de commits |

| **GitHub** | Hospedagem do repositório e documentação |


---

##  Estrutura do Sistema

O projeto foi organizado de forma modular, separando cada tela em seu próprio arquivo HTML e compartilhando um único CSS e JavaScript:

```text
rolezin-mvp/
├── index.html          # Página inicial com destaque, busca e filtros de eventos
├── detalhe.html        # Detalhes do evento, favoritar e contato com o organizador
├── organizador.html    # Área do organizador para cadastro de novos eventos
├── forum.html          # Fórum da comunidade (listagem e criação de tópicos)
├── login.html          # Tela de autenticação de usuários
├── cadastro.html       # Tela de cadastro de novos usuários
├── css/
│   └── style.css       # Folha de estilos global e responsiva
├── js/
│   └── app.js          # Lógica de negócio, validações e manipulação do DOM
├── database/
│   └── rolezin.sql     # Script SQL completo (DDL, DML e consultas de validação)
├── README.md           # Documentação técnica do projeto
└── .gitignore          # Arquivos ignorados pelo Git