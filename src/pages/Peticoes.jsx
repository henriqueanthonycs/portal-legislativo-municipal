import { useState, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import PeticaoCard from '../components/PeticaoCard'
import peticoesIniciais from '../data/peticoes.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

import './Peticoes.css'

// Remove acentos e diferenças entre maiúsculas e minúsculas.
function normalizarTexto(texto) {
  return String(texto)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function Peticoes() {

  // Recupera os parâmetros enviados pela página inicial.
  const [parametros] = useSearchParams()

  // Recupera as petições armazenadas no navegador.
  const [peticoes] = useLocalStorage(
    'portal-peticoes',
    peticoesIniciais
  )

  // Estados da pesquisa e dos filtros.
  const [busca, setBusca] = useState(
    parametros.get('busca') || ''
  )

  const [ano, setAno] = useState(
    parametros.get('ano') || ''
  )

  const [situacao, setSituacao] = useState('')
  const [assunto, setAssunto] = useState('')
  const [ordenacao, setOrdenacao] = useState('recentes')

  // Armazena a petição selecionada.
  const [peticaoSelecionada, setPeticaoSelecionada] =
    useState(null)

  // Referências para as janelas de consulta e login.
  const consultaRef = useRef(null)
  const loginRef = useRef(null)

  // Calcula automaticamente os indicadores.
  const totalPeticoes = peticoes.length

  const totalAbertas = peticoes.filter(
    peticao => peticao.situacao === 'Aberta'
  ).length

  const totalEncerradas = peticoes.filter(
    peticao => peticao.situacao === 'Encerrada'
  ).length

  // Recupera os assuntos existentes.
  const assuntos = [...new Set(
    peticoes.map(peticao => peticao.assunto)
  )].sort()

  // Recupera os anos existentes.
  const anos = [...new Set(
    peticoes.map(peticao => peticao.dataCriacao.slice(0, 4))
  )].sort((a, b) => Number(b) - Number(a))

  // Filtra e ordena as petições.
  const peticoesFiltradas = peticoes

    .filter(peticao => {

      const texto = normalizarTexto(
        `${peticao.titulo}
         ${peticao.descricao}
         ${peticao.assunto}
         ${peticao.autor}`
      )

      const correspondeBusca =
        texto.includes(normalizarTexto(busca))

      const correspondeSituacao =
        !situacao || peticao.situacao === situacao

      const correspondeAssunto =
        !assunto || peticao.assunto === assunto

      const correspondeAno =
        !ano || peticao.dataCriacao.startsWith(ano)

      return correspondeBusca &&
             correspondeSituacao &&
             correspondeAssunto &&
             correspondeAno
    })

    .sort((a, b) => {

      if (ordenacao === 'antigas') {
        return a.dataCriacao.localeCompare(b.dataCriacao)
      }

      if (ordenacao === 'apoiadas') {
        return b.favoraveis - a.favoraveis
      }

      return b.dataCriacao.localeCompare(a.dataCriacao)
    })

  // Remove todos os filtros.
  function limparFiltros() {
    setBusca('')
    setAno('')
    setSituacao('')
    setAssunto('')
    setOrdenacao('recentes')
  }

  // Abre a consulta completa de uma petição.
  function consultarPeticao(peticao) {

    setPeticaoSelecionada(peticao)

    consultaRef.current.showModal()
  }

  // Fecha a consulta.
  function fecharConsulta() {
    consultaRef.current.close()
  }

  // Informa que é necessário realizar login.
  function solicitarLogin() {
    loginRef.current.showModal()
  }

  // Fecha o aviso de login.
  function fecharLogin() {
    loginRef.current.close()
  }

  return (
    <section className="peticoes-pagina">

      {/* Caminho de navegação */}
      <div className="peticoes-navegacao">

        <Link to="/">Início</Link>
        <span>/</span>
        <span>Petições Populares</span>

      </div>

      {/* Cabeçalho da página */}
      <div className="peticoes-cabecalho">

        <div className="peticoes-titulo">

          <h1>Petições Populares</h1>

          <p>
            Conheça as propostas da população e participe
            das discussões do município.
          </p>

        </div>

        <button
          type="button"
          className="peticoes-nova"
          onClick={solicitarLogin}
        >
          + Nova petição
        </button>

      </div>

      {/* Aviso acadêmico */}
      <p className="peticoes-aviso">
        Ambiente acadêmico demonstrativo — dados fictícios.
        As manifestações não possuem valor de votação oficial.
      </p>

      {/* Indicadores automáticos */}
      <div className="peticoes-indicadores">

        <div className="peticoes-indicador">

          <strong>{totalPeticoes}</strong>

          <span>Petições cadastradas</span>

        </div>

        <div className="peticoes-indicador">

          <strong>{totalAbertas}</strong>

          <span>Abertas à participação</span>

        </div>

        <div className="peticoes-indicador">

          <strong>{totalEncerradas}</strong>

          <span>Encerradas</span>

        </div>

      </div>

      {/* Barra de pesquisa */}
      <div className="peticoes-pesquisa">

        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          type="search"
          placeholder="Pesquisar petições populares..."
          aria-label="Pesquisar petições"
          value={busca}
          onChange={evento => setBusca(evento.target.value)}
        />

      </div>

      {/* Filtros */}
      <div className="peticoes-filtros">

        <span>Filtros:</span>

        <select
          aria-label="Filtrar por situação"
          value={situacao}
          onChange={evento => setSituacao(evento.target.value)}
        >
          <option value="">Todas as situações</option>
          <option value="Aberta">Abertas</option>
          <option value="Encerrada">Encerradas</option>
        </select>

        <select
          aria-label="Filtrar por assunto"
          value={assunto}
          onChange={evento => setAssunto(evento.target.value)}
        >

          <option value="">Todos os assuntos</option>

          {assuntos.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}

        </select>

        <select
          aria-label="Filtrar por ano"
          value={ano}
          onChange={evento => setAno(evento.target.value)}
        >

          <option value="">Todos os anos</option>

          {anos.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}

        </select>

        <button
          type="button"
          onClick={limparFiltros}
        >
          Limpar filtros
        </button>

      </div>

      {/* Quantidade de resultados e ordenação */}
      <div className="peticoes-resultados">

        <p aria-live="polite">

          <strong>{peticoesFiltradas.length}</strong>

          {peticoesFiltradas.length === 1
            ? ' petição encontrada'
            : ' petições encontradas'}

        </p>

        <select
          aria-label="Ordenar petições"
          value={ordenacao}
          onChange={evento => setOrdenacao(evento.target.value)}
        >
          <option value="recentes">Mais recentes</option>
          <option value="antigas">Mais antigas</option>
          <option value="apoiadas">Mais apoiadas</option>
        </select>

      </div>

      {/* Listagem das petições */}
      <div className="peticoes-listagem">

        {peticoesFiltradas.length > 0 ? (

          peticoesFiltradas.map(peticao => (

            <PeticaoCard
              key={peticao.id}
              peticao={peticao}
              onConsultar={consultarPeticao}
              onParticipar={solicitarLogin}
            />

          ))

        ) : (

          <div className="peticoes-vazio">

            <h2>Nenhuma petição encontrada</h2>

            <p>
              Tente modificar os filtros ou os termos da pesquisa.
            </p>

            <button
              type="button"
              onClick={limparFiltros}
            >
              Limpar filtros
            </button>

          </div>

        )}

      </div>

      {/* Janela de consulta da petição */}
      <dialog
        ref={consultaRef}
        className="peticao-modal"
        aria-labelledby="peticao-modal-titulo"
        onClose={() => setPeticaoSelecionada(null)}
        onClick={evento => {
          if (evento.target === evento.currentTarget) {
            fecharConsulta()
          }
        }}
      >

        {peticaoSelecionada && (

          <div className="peticao-modal-conteudo">

            <button
              type="button"
              className="peticao-modal-fechar"
              aria-label="Fechar consulta"
              onClick={fecharConsulta}
            >
              ×
            </button>

            <span className="peticao-modal-categoria">
              {peticaoSelecionada.assunto}
            </span>

            <h2 id="peticao-modal-titulo">
              {peticaoSelecionada.titulo}
            </h2>

            <p className="peticao-modal-informacoes">

              Publicada por {peticaoSelecionada.autor}

              {' em '}

              {peticaoSelecionada.dataCriacao
                .split('-')
                .reverse()
                .join('/')}

            </p>

            <span className={
              `peticao-status ${
                peticaoSelecionada.situacao === 'Aberta'
                  ? 'aberta'
                  : 'encerrada'
              }`
            }>
              {peticaoSelecionada.situacao}
            </span>

            {/* Descrição completa */}
            <div className="peticao-modal-descricao">

              <h3>Sobre a petição</h3>

              <p>{peticaoSelecionada.descricao}</p>

            </div>

            {/* Participação popular */}
            <div className="peticao-participacao">

              <h3>Participação popular</h3>

              <div className="peticao-participacao-numeros">

                <div className="peticao-numero favoravel">

                  <strong>
                    {peticaoSelecionada.favoraveis}
                  </strong>

                  <span>Favoráveis</span>

                </div>

                <div className="peticao-numero contrario">

                  <strong>
                    {peticaoSelecionada.contrarios}
                  </strong>

                  <span>Contrários</span>

                </div>

              </div>

              {peticaoSelecionada.situacao === 'Aberta' ? (

                <div className="peticao-participacao-botoes">

                  <button
                    type="button"
                    className="botao-favoravel"
                    onClick={solicitarLogin}
                  >
                    Sou favorável
                  </button>

                  <button
                    type="button"
                    className="botao-contrario"
                    onClick={solicitarLogin}
                  >
                    Sou contrário
                  </button>

                </div>

              ) : (

                <p className="peticao-encerrada-aviso">
                  A participação nesta petição está encerrada.
                </p>

              )}

              <p className="peticao-participacao-aviso">
                Manifestações demonstrativas, sem valor de
                votação oficial ou assinatura legal.
              </p>

            </div>

            {/* Comentários da petição */}
            <div className="peticao-comentarios">

              <h3>
                Comentários ({peticaoSelecionada.comentarios.length})
              </h3>

              {peticaoSelecionada.comentarios.length > 0 ? (

                peticaoSelecionada.comentarios.map(comentario => (

                  <div
                    key={comentario.id}
                    className="peticao-comentario-card"
                  >

                    <strong>{comentario.autor}</strong>

                    <span>
                      {comentario.data
                        .split('-')
                        .reverse()
                        .join('/')}
                    </span>

                    <p>{comentario.conteudo}</p>

                  </div>

                ))

              ) : (

                <p className="peticao-sem-comentarios">
                  Nenhum comentário publicado.
                </p>

              )}

              {peticaoSelecionada.situacao === 'Aberta' && (

                <button
                  type="button"
                  className="peticao-comentar"
                  onClick={solicitarLogin}
                >
                  Escrever comentário
                </button>

              )}

            </div>

          </div>

        )}

      </dialog>

      {/* Janela de login necessário */}
      <dialog
        ref={loginRef}
        className="peticao-login-modal"
        aria-labelledby="peticao-login-titulo"
        onClick={evento => {
          if (evento.target === evento.currentTarget) {
            fecharLogin()
          }
        }}
      >

        <div className="peticao-login-conteudo">

          <button
            type="button"
            className="peticao-modal-fechar"
            aria-label="Fechar aviso"
            onClick={fecharLogin}
          >
            ×
          </button>

          {/* Ícone de cadeado */}
          <div className="peticao-login-icone">

            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>

          </div>

          <h2 id="peticao-login-titulo">
            Login necessário
          </h2>

          <p>
            Para participar das petições populares,
            é necessário entrar na sua conta.
          </p>

          {/* Redireciona para a página de login */}
          <Link
            to="/login"
            className="peticao-login-entrar"
            onClick={fecharLogin}
          >
            Fazer login
          </Link>

          <button
            type="button"
            className="peticao-login-cancelar"
            onClick={fecharLogin}
          >
            Continuar como visitante
          </button>

          <small>
            Ambiente acadêmico demonstrativo.
          </small>

        </div>

      </dialog>

    </section>
  )
}

export default Peticoes