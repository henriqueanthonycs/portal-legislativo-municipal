/* Sessões fictícias para demonstração acadêmica */

const agenda = [
  {
    id: 1,
    titulo: 'Sessão Ordinária',
    tipo: 'Ordinária',
    data: '2026-12-01',
    horario: '19:00',
    local: 'Câmara Municipal de Formosa',
    situacao: 'Agendada',
    pautas: [
      {
        id: 1,
        numero: 'PL nº 012/2026',
        titulo: 'Ampliação do acesso à tecnologia nas escolas municipais'
      },
      {
        id: 2,
        numero: 'PL nº 030/2026',
        titulo: 'Melhorias na infraestrutura das escolas municipais'
      }
    ],
    linkTransmissao: 'https://www.youtube.com/@C%C3%A2maraMunicipaldeFormosa-GO'
  },
  {
    id: 2,
    titulo: 'Sessão Extraordinária',
    tipo: 'Extraordinária',
    data: '2026-12-03',
    horario: '14:00',
    local: 'Câmara Municipal de Formosa',
    situacao: 'Agendada',
    pautas: [
      {
        id: 1,
        numero: 'PL nº 028/2026',
        titulo: 'Discussão e votação do orçamento municipal'
      }
    ],
    linkTransmissao: 'https://www.youtube.com/@C%C3%A2maraMunicipaldeFormosa-GO'
  },
  {
    id: 3,
    titulo: 'Sessão Ordinária',
    tipo: 'Ordinária',
    data: '2026-12-08',
    horario: '19:00',
    local: 'Câmara Municipal de Formosa',
    situacao: 'Agendada',
    pautas: [
      {
        id: 1,
        numero: 'PL nº 035/2025',
        titulo: 'Programa de atendimento médico itinerante'
      }
    ],
    linkTransmissao: 'https://www.youtube.com/@C%C3%A2maraMunicipaldeFormosa-GO'
  },
  {
    id: 4,
    titulo: 'Sessão Ordinária',
    tipo: 'Ordinária',
    data: '2026-12-15',
    horario: '19:00',
    local: 'Câmara Municipal de Formosa',
    situacao: 'Agendada',
    pautas: [
      {
        id: 1,
        numero: 'PL nº 032/2026',
        titulo: 'Melhorias no transporte público municipal'
      },
      {
        id: 2,
        numero: 'PL nº 033/2026',
        titulo: 'Incentivo às atividades esportivas municipais'
      }
    ],
    linkTransmissao: 'https://www.youtube.com/@C%C3%A2maraMunicipaldeFormosa-GO'
  }
]

export default agenda