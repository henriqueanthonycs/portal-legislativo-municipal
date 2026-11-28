/* Dados demonstrativos das petições populares */

const peticoes = [
  {
    id: 1,
    titulo: 'Ampliação da iluminação pública nos bairros',
    descricao: 'Solicitação de melhorias na iluminação pública dos bairros do município, visando maior segurança para os moradores.',
    assunto: 'Infraestrutura',
    autor: 'Cidadão demonstrativo',
    dataCriacao: '2026-11-25',
    situacao: 'Aberta',
    favoraveis: 128,
    contrarios: 12,
    comentarios: [
      {
        id: 1,
        autor: 'Cidadão 01',
        conteudo: 'A iluminação precisa ser melhorada em diversos bairros.',
        data: '2026-11-26'
      }
    ]
  },
  {
    id: 2,
    titulo: 'Criação de espaços públicos de lazer',
    descricao: 'Proposta de construção e revitalização de espaços destinados à prática esportiva e ao lazer da população.',
    assunto: 'Esporte e lazer',
    autor: 'Cidadão demonstrativo',
    dataCriacao: '2026-11-20',
    situacao: 'Aberta',
    favoraveis: 96,
    contrarios: 8,
    comentarios: []
  },
  {
    id: 3,
    titulo: 'Melhorias no transporte público municipal',
    descricao: 'Solicitação de ampliação das linhas e horários de atendimento do transporte coletivo.',
    assunto: 'Transporte',
    autor: 'Cidadão demonstrativo',
    dataCriacao: '2026-11-15',
    situacao: 'Encerrada',
    favoraveis: 215,
    contrarios: 24,
    comentarios: []
  },
  {
    id: 4,
    titulo: 'Ampliação da coleta seletiva no município',
    descricao: 'Proposta de ampliação dos serviços de coleta seletiva e instalação de pontos de descarte de materiais recicláveis.',
    assunto: 'Meio ambiente',
    autor: 'Cidadão demonstrativo',
    dataCriacao: '2026-11-10',
    situacao: 'Aberta',
    favoraveis: 84,
    contrarios: 5,
    comentarios: []
  },
  {
    id: 5,
    titulo: 'Melhorias nas unidades básicas de saúde',
    descricao: 'Solicitação de melhorias na infraestrutura e ampliação do atendimento nas unidades básicas de saúde do município.',
    assunto: 'Saúde',
    autor: 'Cidadão demonstrativo',
    dataCriacao: '2026-10-28',
    situacao: 'Aberta',
    favoraveis: 302,
    contrarios: 16,
    comentarios: []
  }
]

export default peticoes