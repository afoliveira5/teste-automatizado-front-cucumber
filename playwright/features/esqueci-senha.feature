# language: pt
Funcionalidade: Esqueci a senha no treinaQA
  Como usuario
  Quero solicitar recuperacao de senha
  Para recuperar o acesso

  Contexto:
    Dado que estou na tela de esqueci a senha

  @sucesso @esqueci-senha
  Cenario: Solicitar recuperacao com e-mail valido
    Quando eu solicito recuperacao com e-mail valido
    Entao eu devo ver toast de sucesso na recuperacao

  @erro @esqueci-senha
  Cenario: Solicitar recuperacao sem e-mail
    Quando eu solicito recuperacao com e-mail vazio
    Entao eu devo ver toast de erro na recuperacao
