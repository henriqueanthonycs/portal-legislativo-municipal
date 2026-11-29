import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import LeiCard from '../components/LeiCard'
import leisIniciais from '../data/leis.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

import './Leis.css'

/* Remove acentos e diferenças entre maiúsculas e minúsculas. */
function normalizarTexto(texto) {
  return String(texto)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function Leis() {

  // Recebe parâmetros enviados pela página inicial.
  const [parametros, setParametros] = useSearchParams()

  // Recupera as leis armazenadas no navegador.
  const [leis] = useLocalStorage(
    'portal-leis',
    leisIniciais
  )

  // Estados responsáveis pela pesquisa e pelos filtros.
  const [busca, setBusca] = useState(
    parametros.get('busca') || ''
  )

  const [ano, setAno] = useState(
    parametros.get('ano') || ''
  )

  const [assunto, setAssunto] = useState('')
  const [situacao, setSituacao] = useState('')
  const [ordenacao, setOrdenacao] = useState('recentes')

  // Guarda os filtros somente quando a pesquisa é confirmada.
  const [aplicados, setAplicados] = useState(() => parametros.has('busca') || parametros.has('ano') || parametros.has('pesquisar')
    ? { busca: parametros.get('busca') || '', ano: parametros.get('ano') || '', assunto: '', situacao: '' }
    : null)

  function filtrar(evento) {
    evento.preventDefault()
    setAplicados({ busca, ano, assunto, situacao })
  }

  // Armazena a lei selecionada para consulta.
  const [leiSelecionada, setLeiSelecionada] = useState(null)

  // Gera automaticamente os anos disponíveis.
  const anosDisponiveis = [...new Set(
    leis.map(lei => lei.ano)
  )].sort((a, b) => b - a)

  // Gera automaticamente os assuntos disponíveis.
  const assuntosDisponiveis = [...new Set(
    leis.map(lei => lei.assunto)
  )].sort((a, b) => a.localeCompare(b, 'pt-BR'))

  // Filtra as leis de acordo com os campos selecionados.
  const leisFiltradas = leis.filter(lei => {
    if (!aplicados) return false

    const textoLei = normalizarTexto(
      `${lei.numero}/${lei.ano} ${lei.titulo}
       ${lei.ementa} ${lei.assunto}`
    )

    const correspondeBusca = textoLei.includes(
      normalizarTexto(aplicados.busca)
    )

    const correspondeAno =
      aplicados.ano === '' || String(lei.ano) === aplicados.ano

    const correspondeAssunto =
      aplicados.assunto === '' || lei.assunto === aplicados.assunto

    const correspondeSituacao =
      aplicados.situacao === '' || lei.situacao === aplicados.situacao

    return (
      correspondeBusca &&
      correspondeAno &&
      correspondeAssunto &&
      correspondeSituacao
    )
  })

  // Ordena os resultados pela data de publicação.
  const leisOrdenadas = [...leisFiltradas].sort((a, b) => {

    if (ordenacao === 'antigas') {
      return a.dataPublicacao.localeCompare(b.dataPublicacao)
    }

    return b.dataPublicacao.localeCompare(a.dataPublicacao)
  })

  // Limpa todos os filtros.
  function limparFiltros() {
    setBusca('')
    setAno('')
    setAssunto('')
    setSituacao('')
    setOrdenacao('recentes')
    setAplicados(null)
    setParametros({}, { replace: true })
  }

  // Abre os detalhes da lei selecionada.
  function consultarLei(lei) {
    setLeiSelecionada(lei)
  }

  return (
    <section className="leis-pagina">

<div className="leis-titulo">
        <h1>Leis Municipais</h1>

        <p>
          Consulte a legislação municipal de Formosa.
        </p>
      </div>

      <form onSubmit={filtrar}>
      <div className="leis-pesquisa">

        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          type="search"
          placeholder="Pesquise por número, título ou assunto..."
          aria-label="Pesquisar leis"
          value={busca}
          onChange={evento => setBusca(evento.target.value)}
        />

      <button type="submit" className="pesquisa-confirmar">Pesquisar</button>
      </div>

      <div className="leis-filtros">

        <span>Filtros:</span>

        <select
          aria-label="Filtrar por ano"
          value={ano}
          onChange={evento => setAno(evento.target.value)}
        >
          <option value="">Todos os anos</option>

          {anosDisponiveis.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          aria-label="Filtrar por assunto"
          value={assunto}
          onChange={evento => setAssunto(evento.target.value)}
        >
          <option value="">Todos os assuntos</option>

          {assuntosDisponiveis.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          aria-label="Filtrar por situação"
          value={situacao}
          onChange={evento => setSituacao(evento.target.value)}
        >
          <option value="">Todas as situações</option>
          <option value="Vigente">Vigentes</option>
          <option value="Revogada">Revogadas</option>
        </select>

        <button type="submit" className="filtro-confirmar">Filtrar</button>
        <button
          type="button"
          className="leis-limpar"
          onClick={limparFiltros}
        >
          Limpar filtros
        </button>

      </div>
      </form>
      {aplicados && (<>

      <div className="leis-resultados">

        <p aria-live="polite">
          <strong>{leisOrdenadas.length}</strong>
          {leisOrdenadas.length === 1
            ? ' lei encontrada'
            : ' leis encontradas'}
        </p>

        <select
          aria-label="Ordenar resultados"
          value={ordenacao}
          onChange={evento => setOrdenacao(evento.target.value)}
        >
          <option value="recentes">
            Mais recentes primeiro
          </option>

          <option value="antigas">
            Mais antigas primeiro
          </option>
        </select>

      </div>

      <div className="leis-listagem">

        {leisOrdenadas.length > 0 ? (

          leisOrdenadas.map(lei => (
            <LeiCard
              key={lei.id}
              lei={lei}
              onConsultar={consultarLei}
            />
          ))

        ) : (

          <div className="leis-vazio">
            <h2>Nenhuma lei encontrada</h2>

            <p>
              Tente utilizar outros termos ou alterar os filtros.
            </p>

            <button
              type="button"
              onClick={limparFiltros}
            >
              Limpar pesquisa
            </button>
          </div>

        )}

      </div>

      </>)}

      {leiSelecionada && (

        <div
          className="lei-modal-fundo"
          onClick={() => setLeiSelecionada(null)}
        >

          <div
            className="lei-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lei-modal-titulo"
            onClick={evento => evento.stopPropagation()}
          >

            <button
              type="button"
              className="lei-modal-fechar"
              aria-label="Fechar consulta"
              onClick={() => setLeiSelecionada(null)}
            >
              ×
            </button>

            <span className="lei-numero">
              Lei nº {leiSelecionada.numero}/{leiSelecionada.ano}
            </span>

            <h2 id="lei-modal-titulo">
              {leiSelecionada.titulo}
            </h2>

            <p>
              <strong>Situação:</strong> {leiSelecionada.situacao}
            </p>

            <p>
              <strong>Assunto:</strong> {leiSelecionada.assunto}
            </p>

            <p>
              <strong>Publicação:</strong>{' '}
              {leiSelecionada.dataPublicacao
                .split('-')
                .reverse()
                .join('/')}
            </p>

            <h3>Ementa</h3>

            <p>{leiSelecionada.ementa}</p>

            {leiSelecionada.linkDocumento ? (

              <a
                className="lei-documento"
                href={leiSelecionada.linkDocumento}
                target="_blank"
                rel="noopener noreferrer"
              >
                Acessar documento completo
              </a>

            ) : (

              <p className="lei-documento-aviso">
                Documento integral indisponível nesta demonstração.
              </p>

            )}

          </div>

        </div>

      )}

    </section>
  )
}

export default Leis