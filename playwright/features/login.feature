# language: pt
Funcionalidade: Login no treinaQA
  Como usuario do treinaQA
  Quero autenticar na aplicacao
  Para acessar a area logada

  @sucesso @login
  Cenario: Login com usuario valido
    Dado que estou na tela de login
    Quando eu faco login com usuario valido
    Entao eu devo ver a home apos o login

  @erro @login
  Cenario: Login com credenciais invalidas
    Dado que estou na tela de login
    Quando eu tento login com usuario invalido
    Entao eu devo ver toast de erro no login
