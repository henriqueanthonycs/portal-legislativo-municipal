import { useState, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'

import ProjetoCard from '../components/ProjetoCard'
import projetosIniciais from '../data/projetos.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

import './Projeto.css'

/* Normaliza os textos utilizados na pesquisa. */
function normalizarTexto(texto) {
  return String(texto)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function Projeto() {

  // Recebe os parâmetros da página inicial.
  const [parametros, setParametros] = useSearchParams()

  // Recupera os projetos armazenados.
  const [projetos] = useLocalStorage(
    'portal-projetos',
    projetosIniciais
  )

  // Recupera as avaliações armazenadas.
  const [avaliacoes, setAvaliacoes] = useLocalStorage(
    'portal-avaliacoes',
    []
  )

  // Estados dos campos de pesquisa.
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

  // Projeto selecionado para consulta.
  const [projetoSelecionado, setProjetoSelecionado] =
    useState(null)

  // Referência para a janela de consulta.
  const modalRef = useRef(null)

  // Identificador temporário do cidadão.
  // Será substituído pelo usuário autenticado.
  const usuarioId = 'cidadao-demo'

  // Gera os anos disponíveis automaticamente.
  const anosDisponiveis = [...new Set(
    projetos.map(projeto => projeto.ano)
  )].sort((a, b) => b - a)

  // Gera os assuntos disponíveis automaticamente.
  const assuntosDisponiveis = [...new Set(
    projetos.map(projeto => projeto.assunto)
  )].sort((a, b) => a.localeCompare(b, 'pt-BR'))

  // Realiza a filtragem dos projetos.
  const projetosFiltrados = projetos.filter(projeto => {
    if (!aplicados) return false

    const textoProjeto = normalizarTexto(
      `${projeto.numero}/${projeto.ano}
       ${projeto.titulo}
       ${projeto.ementa}
       ${projeto.assunto}
       ${projeto.autor}`
    )

    const correspondeBusca = textoProjeto.includes(
      normalizarTexto(aplicados.busca)
    )

    const correspondeAno =
      aplicados.ano === '' || String(projeto.ano) === aplicados.ano

    const correspondeAssunto =
      aplicados.assunto === '' || projeto.assunto === aplicados.assunto

    const correspondeSituacao =
      aplicados.situacao === '' || projeto.situacao === aplicados.situacao

    return (
      correspondeBusca &&
      correspondeAno &&
      correspondeAssunto &&
      correspondeSituacao
    )
  })

  // Ordena os projetos pela data.
  const projetosOrdenados = [...projetosFiltrados]
    .sort((a, b) => {

      if (ordenacao === 'antigas') {
        return a.dataApresentacao.localeCompare(
          b.dataApresentacao
        )
      }

      return b.dataApresentacao.localeCompare(
        a.dataApresentacao
      )
    })

  // Calcula a quantidade de avaliações de cada tipo.
  function contarAvaliacoes(projetoId, tipo) {

    return avaliacoes.filter(avaliacao =>
      avaliacao.projetoId === projetoId &&
      avaliacao.tipo === tipo
    ).length
  }

  // Recupera a avaliação do cidadão atual.
  function obterMinhaAvaliacao(projetoId) {

    return avaliacoes.find(avaliacao =>
      avaliacao.projetoId === projetoId &&
      avaliacao.usuarioId === usuarioId
    )
  }

  // Registra, altera ou remove uma avaliação.
  function avaliarProjeto(projetoId, tipo) {

    const projeto = projetos.find(
      item => item.id === projetoId
    )

    // Permite avaliar somente projetos em tramitação.
    if (!projeto || projeto.situacao !== 'Em tramitação') {
      return
    }

    setAvaliacoes(anteriores => {

      const avaliacaoExistente = anteriores.find(
        avaliacao =>
          avaliacao.projetoId === projetoId &&
          avaliacao.usuarioId === usuarioId
      )

      // Se ainda não avaliou, adiciona uma avaliação.
      if (!avaliacaoExistente) {

        return [
          ...anteriores,
          {
            id: crypto.randomUUID(),
            projetoId: projetoId,
            usuarioId: usuarioId,
            tipo: tipo,
            data: new Date().toISOString()
          }
        ]
      }

      // Se clicar novamente na mesma opção, remove.
      if (avaliacaoExistente.tipo === tipo) {

        return anteriores.filter(
          avaliacao => avaliacao.id !== avaliacaoExistente.id
        )
      }

      // Se escolher outra opção, altera a avaliação.
      return anteriores.map(avaliacao =>

        avaliacao.id === avaliacaoExistente.id

          ? {
              ...avaliacao,
              tipo: tipo,
              data: new Date().toISOString()
            }

          : avaliacao
      )
    })
  }

  // Limpa os campos de pesquisa.
  function limparFiltros() {
    setBusca('')
    setAno('')
    setAssunto('')
    setSituacao('')
    setOrdenacao('recentes')
    setAplicados(null)
    setParametros({}, { replace: true })
  }

  // Abre a janela de consulta.
  function consultarProjeto(projeto) {
    setProjetoSelecionado(projeto)
    modalRef.current.showModal()
  }

  // Fecha a janela de consulta.
  function fecharProjeto() {
    modalRef.current.close()
  }

  return (
    <section className="projetos-pagina">

<div className="projetos-titulo">

        <h1>Projetos de Lei</h1>

        <p>
          Acompanhe as propostas legislativas e participe
          das discussões do município.
        </p>

      </div>

      <form onSubmit={filtrar}>
      <div className="projetos-pesquisa">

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
          aria-label="Pesquisar projetos"
          value={busca}
          onChange={evento => setBusca(evento.target.value)}
        />

      <button type="submit" className="pesquisa-confirmar">Pesquisar</button>
      </div>

      <div className="projetos-filtros">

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
          <option value="Em tramitação">Em tramitação</option>
          <option value="Aprovado">Aprovados</option>
          <option value="Rejeitado">Rejeitados</option>
          <option value="Arquivado">Arquivados</option>
        </select>

        <button type="submit" className="filtro-confirmar">Filtrar</button>
        <button
          type="button"
          className="projetos-limpar"
          onClick={limparFiltros}
        >
          Limpar filtros
        </button>

      </div>
      </form>
      {aplicados && (<>

      <div className="projetos-resultados">

        <p aria-live="polite">
          <strong>{projetosOrdenados.length}</strong>

          {projetosOrdenados.length === 1
            ? ' projeto encontrado'
            : ' projetos encontrados'}
        </p>

        <select
          aria-label="Ordenar projetos"
          value={ordenacao}
          onChange={evento => setOrdenacao(evento.target.value)}
        >
          <option value="recentes">
            Mais recentes primeiro
          </option>

          <option value="antigas">
            Mais antigos primeiro
          </option>
        </select>

      </div>

      <div className="projetos-listagem">

        {projetosOrdenados.length > 0 ? (

          projetosOrdenados.map(projeto => (

            <ProjetoCard
              key={projeto.id}
              projeto={projeto}
              favoraveis={
                contarAvaliacoes(projeto.id, 'favoravel')
              }
              contrarios={
                contarAvaliacoes(projeto.id, 'contrario')
              }
              onConsultar={consultarProjeto}
            />

          ))

        ) : (

          <div className="projetos-vazio">

            <h2>Nenhum projeto encontrado</h2>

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

      <dialog
        ref={modalRef}
        className="projeto-modal"
        aria-labelledby="projeto-modal-titulo"
        onClose={() => setProjetoSelecionado(null)}
        onClick={evento => {
          if (evento.target === evento.currentTarget) {
            fecharProjeto()
          }
        }}
      >

        {projetoSelecionado && (

          <div className="projeto-modal-conteudo">

            <button
              type="button"
              className="projeto-modal-fechar"
              aria-label="Fechar consulta"
              onClick={fecharProjeto}
            >
              ×
            </button>

            <span className="projeto-numero">
              Projeto de Lei nº {projetoSelecionado.numero}/
              {projetoSelecionado.ano}
            </span>

            <h2 id="projeto-modal-titulo">
              {projetoSelecionado.titulo}
            </h2>

            <p>
              <strong>Situação:</strong>{' '}
              {projetoSelecionado.situacao}
            </p>

            <p>
              <strong>Autoria:</strong>{' '}
              {projetoSelecionado.autor}
            </p>

            <p>
              <strong>Assunto:</strong>{' '}
              {projetoSelecionado.assunto}
            </p>

            <p>
              <strong>Apresentação:</strong>{' '}
              {projetoSelecionado.dataApresentacao
                .split('-')
                .reverse()
                .join('/')}
            </p>

            <h3>Ementa</h3>

            <p>{projetoSelecionado.ementa}</p>

            {projetoSelecionado.linkDocumento ? (

              <a
                className="projeto-documento"
                href={projetoSelecionado.linkDocumento}
                target="_blank"
                rel="noopener noreferrer"
              >
                Acessar documento completo
              </a>

            ) : (

              <p className="projeto-documento-aviso">
                Documento integral indisponível nesta demonstração.
              </p>

            )}

            <div className="projeto-participacao">

              <h3>Participação popular</h3>

              <div className="projeto-contagem" aria-live="polite">

                <div>
                  <strong>
                    {contarAvaliacoes(
                      projetoSelecionado.id,
                      'favoravel'
                    )}
                  </strong>
                  <span>Favoráveis</span>
                </div>

                <div>
                  <strong>
                    {contarAvaliacoes(
                      projetoSelecionado.id,
                      'contrario'
                    )}
                  </strong>
                  <span>Contrários</span>
                </div>

              </div>

              {projetoSelecionado.situacao === 'Em tramitação' ? (

                <>

                  <p>Qual é a sua opinião sobre este projeto?</p>

                  <div className="projeto-botoes-avaliacao">

                    <button
                      type="button"
                      className={
                        `botao-favoravel ${
                          obterMinhaAvaliacao(
                            projetoSelecionado.id
                          )?.tipo === 'favoravel'
                            ? 'selecionado'
                            : ''
                        }`
                      }
                      aria-pressed={
                        obterMinhaAvaliacao(
                          projetoSelecionado.id
                        )?.tipo === 'favoravel'
                      }
                      onClick={() => avaliarProjeto(
                        projetoSelecionado.id,
                        'favoravel'
                      )}
                    >
                      Sou favorável
                    </button>

                    <button
                      type="button"
                      className={
                        `botao-contrario ${
                          obterMinhaAvaliacao(
                            projetoSelecionado.id
                          )?.tipo === 'contrario'
                            ? 'selecionado'
                            : ''
                        }`
                      }
                      aria-pressed={
                        obterMinhaAvaliacao(
                          projetoSelecionado.id
                        )?.tipo === 'contrario'
                      }
                      onClick={() => avaliarProjeto(
                        projetoSelecionado.id,
                        'contrario'
                      )}
                    >
                      Sou contrário
                    </button>

                  </div>

                  <p className="projeto-participacao-aviso">
                    Avaliação demonstrativa, sem valor de votação
                    oficial. Clique novamente na opção selecionada
                    para remover sua avaliação.
                  </p>

                </>

              ) : (

                <p className="projeto-participacao-aviso">
                  A participação neste projeto está encerrada.
                </p>

              )}

            </div>

          </div>

        )}

      </dialog>

    </section>
  )
}

export default Projeto