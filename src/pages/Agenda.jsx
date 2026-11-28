import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import Calendario from '../components/Calendario'
import SessaoCard from '../components/SessaoCard'

import agendaInicial from '../data/agenda.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

import './Agenda.css'

const meses = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro'
]

function Agenda() {

  // Recupera os parâmetros da página inicial.
  const [parametros] = useSearchParams()

  // Recupera as sessões armazenadas no navegador.
  const [sessoes] = useLocalStorage(
    'portal-agenda',
    agendaInicial
  )

  // Recupera a data atual.
  const hoje = new Date()

  // Verifica se foi enviado um ano pela página inicial.
  const anoRecebido = Number(parametros.get('ano'))

  const anoInicial =
    anoRecebido >= 1900 && anoRecebido <= 2100
      ? anoRecebido
      : hoje.getFullYear()

  // Estados responsáveis pelo calendário.
  const [mes, setMes] = useState(hoje.getMonth())
  const [ano, setAno] = useState(anoInicial)

  // Estado responsável pelo dia selecionado.
  const [dataSelecionada, setDataSelecionada] =
    useState('')

  // Normaliza os textos para realizar a pesquisa.
  function normalizarTexto(texto) {
    return String(texto)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
  }

  // Recupera uma possível pesquisa da página inicial.
  const busca = parametros.get('busca') || ''

  // Filtra as sessões conforme a pesquisa recebida.
  const sessoesPesquisadas = sessoes.filter(sessao => {

    const texto = normalizarTexto(
      `${sessao.titulo}
       ${sessao.tipo}
       ${sessao.local}
       ${sessao.pautas.map(
         pauta => `${pauta.numero} ${pauta.titulo}`
       ).join(' ')}`
    )

    return texto.includes(normalizarTexto(busca))
  })

  // Cria o prefixo correspondente ao mês selecionado.
  const mesSelecionado =
    `${ano}-${String(mes + 1).padStart(2, '0')}`

  // Filtra as sessões do mês atual.
  const sessoesDoMes = sessoesPesquisadas.filter(
    sessao => sessao.data.startsWith(mesSelecionado)
  )

  // Filtra as sessões pelo dia selecionado.
  const sessoesFiltradas = sessoesDoMes.filter(
    sessao =>
      dataSelecionada === '' ||
      sessao.data === dataSelecionada
  )

  // Ordena as sessões pela data e horário.
  const sessoesOrdenadas = [...sessoesFiltradas].sort(
    (a, b) => {

      const dataA = `${a.data}T${a.horario}`
      const dataB = `${b.data}T${b.horario}`

      return dataA.localeCompare(dataB)
    }
  )

  // Calcula automaticamente o total de pautas exibidas.
  const totalPautas = sessoesOrdenadas.reduce(
    (total, sessao) => total + sessao.pautas.length,
    0
  )

  // Altera o mês exibido no calendário.
  function alterarMes(direcao) {

    const novaData = new Date(
      ano,
      mes + direcao,
      1
    )

    setMes(novaData.getMonth())
    setAno(novaData.getFullYear())

    // Remove a seleção ao trocar de mês.
    setDataSelecionada('')
  }

  // Retorna para o mês atual.
  function voltarParaHoje() {

    const dataAtual = new Date()

    setMes(dataAtual.getMonth())
    setAno(dataAtual.getFullYear())
    setDataSelecionada('')
  }

  return (
    <section className="agenda-pagina">

      {/* Caminho de navegação */}
      <div className="agenda-navegacao">

        <Link to="/">Início</Link>
        <span>/</span>
        <span>Agenda Legislativa</span>

      </div>

      {/* Título principal */}
      <div className="agenda-titulo">

        <h1>Agenda Legislativa</h1>

        <p>
          Acompanhe as próximas sessões, discussões e
          votações da Câmara Municipal.
        </p>

      </div>

      {/* Aviso acadêmico */}
      <p className="agenda-aviso">
        Ambiente acadêmico demonstrativo — sessões fictícias.
      </p>

      {/* Organização do calendário e da programação */}
      <div className="agenda-layout">

        {/* Coluna esquerda */}
        <aside className="agenda-coluna-calendario">

          <Calendario
            mes={mes}
            ano={ano}
            sessoes={sessoesPesquisadas}
            dataSelecionada={dataSelecionada}
            onSelecionarData={setDataSelecionada}
            onAlterarMes={alterarMes}
          />

          <button
            type="button"
            className="agenda-hoje"
            onClick={voltarParaHoje}
          >
            Voltar para o mês atual
          </button>

        </aside>

        {/* Coluna direita */}
        <section className="agenda-programacao">

          <div className="agenda-programacao-cabecalho">

            <h2>

              {dataSelecionada
                ? `Programação de ${
                    dataSelecionada
                      .split('-')
                      .reverse()
                      .join('/')
                  }`
                : `Programação de ${meses[mes]}`}

            </h2>

            {/* Contagem automática */}
            <p aria-live="polite">

              <strong>{sessoesOrdenadas.length}</strong>

              {sessoesOrdenadas.length === 1
                ? ' sessão'
                : ' sessões'}

              {' · '}

              <strong>{totalPautas}</strong>

              {totalPautas === 1
                ? ' pauta'
                : ' pautas'}

            </p>

          </div>

          {/* Pesquisa recebida da página inicial */}
          {busca && (

            <div className="agenda-pesquisa-recebida">

              Resultados para: <strong>{busca}</strong>

              <Link to="/agenda">
                Limpar pesquisa
              </Link>

            </div>

          )}

          {/* Listagem dinâmica das sessões */}
          <div className="agenda-listagem">

            {sessoesOrdenadas.length > 0 ? (

              sessoesOrdenadas.map(sessao => (

                <SessaoCard
                  key={sessao.id}
                  sessao={sessao}
                />

              ))

            ) : (

              <div className="agenda-vazio">

                <svg
                  width="45"
                  height="45"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="16"
                    rx="2"
                  />
                  <path d="M16 3v4M8 3v4M3 10h18" />
                  <path d="m10 14 4 4m0-4-4 4" />
                </svg>

                <h3>Nenhuma sessão encontrada</h3>

                <p>
                  Não existem sessões cadastradas para
                  o período selecionado.
                </p>

                {dataSelecionada && (

                  <button
                    type="button"
                    onClick={() => setDataSelecionada('')}
                  >
                    Ver todas as sessões do mês
                  </button>

                )}

              </div>

            )}

          </div>

        </section>

      </div>

    </section>
  )
}

export default Agenda