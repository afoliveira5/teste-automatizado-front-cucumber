# language: pt
Funcionalidade: Atualizar dados no treinaQA
  Como usuario autenticado
  Quero atualizar meus dados
  Para manter o cadastro correto

  As regras de validacao sao as mesmas do cadastro
  (exceto CPF bloqueado e senha ausente nesta tela).

  Contexto:
    Dado que estou logado e na tela de atualizar dados

  @sucesso @atualizar-dados
  Cenario: Salvar dados validos e voltar para a home
    Quando eu altero os dados com valores validos e salvo
    Entao eu devo ver o modal de sucesso e voltar para a home

  @erro @atualizar-dados
  Esquema do Cenario: Erro de validacao na atualizacao
    Quando eu aplico o cenario de erro de atualizacao "<id>"
    Entao o botao salvar deve estar desabilitado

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
