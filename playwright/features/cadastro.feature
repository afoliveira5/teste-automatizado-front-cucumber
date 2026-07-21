# language: pt
Funcionalidade: Cadastro de usuario no treinaQA
  Como visitante
  Quero me cadastrar
  Para acessar o sistema

  Contexto:
    Dado que estou na tela de cadastro

  @sucesso @cadastro
  Cenario: Cadastrar usuario com dados validos
    Quando eu preencho o cadastro com dados validos e confirmo
    Entao eu devo ver o modal de sucesso do cadastro

  @erro @cadastro
  Cenario: Tentar cadastrar e-mail ja existente
    Quando eu tento cadastrar com e-mail ja existente
    Entao eu devo ver erro de e-mail ja cadastrado

  @erro @cadastro
  Esquema do Cenario: Erro de validacao no cadastro
    Quando eu aplico o cenario de erro de cadastro "<id>"
    Entao o botao cadastrar deve estar desabilitado

    Exemplos:
      | id                 |
      | nome-vazio         |
      | nome-um-so         |
      | nome-so-especiais  |
      | nome-uma-letra     |
      | email-vazio        |
      | email-dominio-invalido |
      | celular-vazio      |
      | celular-incompleto |
      | celular-zerado     |
      | cpf-vazio          |
      | cpf-incompleto     |
      | cpf-zerado         |
      | rua-vazia          |
      | rua-so-numero      |
      | rua-um-nome        |
      | rua-muito-curto    |
      | rua-so-especiais   |
      | rua-uma-letra      |
      | numero-vazio       |
      | numero-so-letras   |
      | bairro-vazio       |
      | bairro-so-numero   |
      | bairro-um-nome     |
      | cidade-vazia       |
      | cidade-so-numero   |
      | cidade-um-nome     |
      | estado-vazio       |
      | senha-vazia        |
      | senha-um-caractere |
      | senha-fora-padrao  |
      | senha-sem-especial |
