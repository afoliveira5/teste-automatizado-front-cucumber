import type { CampoAtualizar } from '../pages/treinaqa-atualizar-dados.page.js';

/**
 * Massa treinaQA — Atualizar dados
 * Mesmas regras de negócio do cadastro (exceto CPF bloqueado e senha ausente).
 */
export const treinaQaAtualizarDadosData = {
  login: {
    email: 'teste@gmail.com',
    senha: 'Test@mobi2024',
  },

  /** Alterações válidas pelas regras do site */
  dadosNovos: {
    nome: 'Teste Aparecido Silva',
    email: 'teste@gmail.com',
    celular: '5588996442249',
    rua: 'Rua Manduca Nogueira',
    numeroCasa: '18A',
    bairro: 'Novo Horizonte Sul',
    cidade: 'Lavras da Mangabeira',
    estado: 'CE',
  },

  /**
   * Cenários de erro espelhando cadastro (campos editáveis na atualização).
   * `modo: 'forcar'` = seta valor via DOM (máscara/bloqueio de teclado).
   */
  cenariosErro: [
    // ----- Nome -----
    {
      id: 'nome-vazio',
      campo: 'nomeEdit' as CampoAtualizar,
      valor: '',
      mensagem: 'Nome é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'nome-um-so',
      campo: 'nomeEdit' as CampoAtualizar,
      valor: 'Maria',
      mensagem: 'Nome: informe dois nomes ou mais.',
    },
    {
      id: 'nome-so-especiais',
      campo: 'nomeEdit' as CampoAtualizar,
      valor: '@@@ ###',
      mensagem: 'Nome: não aceite enviar só com caracteres especiais.',
    },
    {
      id: 'nome-uma-letra',
      campo: 'nomeEdit' as CampoAtualizar,
      valor: 'A B',
      mensagem: 'Nome: não aceite apenas uma letra.',
    },

    // ----- E-mail -----
    {
      id: 'email-vazio',
      campo: 'email' as CampoAtualizar,
      valor: '',
      mensagem: 'E-mail é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'email-dominio-invalido',
      campo: 'email' as CampoAtualizar,
      valor: 'pessoa@empresa.com',
      mensagem:
        'formato de email errado: formato correto é seu nome @gmail, @yahoo, @hotmail ou @outlook.',
    },

    // ----- Celular -----
    {
      id: 'celular-vazio',
      campo: 'telefone' as CampoAtualizar,
      valor: '',
      mensagem: 'Celular é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'celular-incompleto',
      campo: 'telefone' as CampoAtualizar,
      valor: '88996442',
      mensagem: 'Celular incompleto.',
    },
    {
      id: 'celular-zerado',
      campo: 'telefone' as CampoAtualizar,
      valor: '0000000000000',
      mensagem: 'Celular: não pode valor zerado.',
      modo: 'forcar' as const,
    },

    // ----- Rua -----
    {
      id: 'rua-vazia',
      campo: 'rua' as CampoAtualizar,
      valor: '',
      mensagem: 'Nome da rua é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'rua-so-numero',
      campo: 'rua' as CampoAtualizar,
      valor: '12345',
      mensagem: 'Nome da rua: não aceite só número.',
    },
    {
      id: 'rua-um-nome',
      campo: 'rua' as CampoAtualizar,
      valor: 'Manduca',
      mensagem: 'Nome da rua: informe o nome completo (dois nomes ou mais).',
    },
    {
      id: 'rua-muito-curto',
      campo: 'rua' as CampoAtualizar,
      valor: 'abc',
      mensagem: 'Nome da rua: texto muito curto.',
    },
    {
      id: 'rua-so-especiais',
      campo: 'rua' as CampoAtualizar,
      valor: '@@@ ###',
      mensagem: 'Nome da rua: não aceite só caracteres especiais.',
    },
    {
      id: 'rua-uma-letra',
      campo: 'rua' as CampoAtualizar,
      valor: 'Rua A',
      mensagem: 'Nome da rua: não aceite só uma letra.',
    },

    // ----- Número da casa -----
    {
      id: 'numero-vazio',
      campo: 'numeroCasa' as CampoAtualizar,
      valor: '',
      mensagem: 'Número da casa é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'numero-so-letras',
      campo: 'numeroCasa' as CampoAtualizar,
      valor: 'ABC',
      mensagem: 'Número da casa: não aceite só letras.',
      modo: 'forcar' as const,
    },

    // ----- Bairro -----
    {
      id: 'bairro-vazio',
      campo: 'bairro' as CampoAtualizar,
      valor: '',
      mensagem: 'Bairro é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'bairro-so-numero',
      campo: 'bairro' as CampoAtualizar,
      valor: '999',
      mensagem: 'Bairro: não aceite só número.',
    },
    {
      id: 'bairro-um-nome',
      campo: 'bairro' as CampoAtualizar,
      valor: 'Centro',
      mensagem: 'Bairro: informe o nome completo (dois nomes ou mais).',
    },

    // ----- Cidade -----
    {
      id: 'cidade-vazia',
      campo: 'cidade' as CampoAtualizar,
      valor: '',
      mensagem: 'Cidade é obrigatório. Não pode ser vazio.',
    },
    {
      id: 'cidade-so-numero',
      campo: 'cidade' as CampoAtualizar,
      valor: '1234',
      mensagem: 'Cidade: não aceite só número.',
    },
    {
      id: 'cidade-um-nome',
      campo: 'cidade' as CampoAtualizar,
      valor: 'Lavras',
      mensagem: 'Cidade: informe o nome completo (dois nomes ou mais).',
    },

    // ----- Estado -----
    {
      id: 'estado-vazio',
      campo: 'estado' as CampoAtualizar,
      valor: '',
      mensagem: 'Estado é obrigatório. Selecione um estado.',
    },
  ],
} as const;
