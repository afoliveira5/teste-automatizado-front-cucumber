# language: pt
Funcionalidade: Excluir cadastro no treinaQA
  Como usuario autenticado
  Quero excluir meu cadastro
  Para remover minha conta do sistema

  @sucesso @excluir
  Cenario: Excluir cadastro com confirmacao
    Dado que cadastrei um usuario novo e estou na home
    Quando eu confirmo a exclusao do cadastro
    Entao eu devo ver o modal de exclusao com sucesso e ir para o login

  @erro @excluir
  Cenario: Cancelar exclusao do cadastro
    Dado que estou logado na home
    Quando eu abro a exclusao e cancelo
    Entao eu continuo na home sem excluir
