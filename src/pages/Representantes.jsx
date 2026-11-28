import { useRef } from 'react'
import { Link } from 'react-router-dom'

import RepresentanteCard from '../components/RepresentanteCard'
import representantesIniciais from '../data/representantes.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

import './Representantes.css'

function Representantes() {

  // Recupera os representantes armazenados no navegador.
  const [representantes] = useLocalStorage(
    'portal-representantes',
    representantesIniciais
  )

  // Cria uma referência para o carrossel.
  const carrosselRef = useRef(null)

  // Separa os representantes do Poder Executivo.
  const executivo = representantes.filter(
    representante => representante.poder === 'Executivo'
  )

  // Separa os representantes do Poder Legislativo.
  const legislativo = representantes.filter(
    representante => representante.poder === 'Legislativo'
  )

  // Ordena os vereadores alfabeticamente.
  const vereadoresOrdenados = [...legislativo].sort(
    (a, b) => a.nome.localeCompare(b.nome, 'pt-BR')
  )

  // Movimenta o carrossel para a esquerda ou direita.
  function moverCarrossel(direcao) {

    const carrossel = carrosselRef.current

    if (!carrossel) return

    // Recupera o primeiro card do carrossel.
    const card = carrossel.querySelector('.representante-card')

    if (!card) return

    // Recupera a largura do card e o espaçamento entre eles.
    const larguraCard = card.getBoundingClientRect().width
    const espacamento = parseFloat(
      getComputedStyle(carrossel).columnGap
    ) || 0

    // Movimenta um representante por clique.
    carrossel.scrollBy({
      left: direcao * (larguraCard + espacamento),
      behavior: 'smooth'
    })
  }

  return (
    <section className="representantes-pagina">

      {/* Caminho de navegação */}
      <div className="representantes-navegacao">

        <Link to="/">Início</Link>
        <span>/</span>
        <span>Representantes Municipais</span>

      </div>

      {/* Título principal */}
      <div className="representantes-titulo">

        <h1>Representantes Municipais</h1>

        <p>
          Conheça os representantes dos poderes Executivo
          e Legislativo de Formosa.
        </p>

      </div>

      {/* Aviso sobre os dados utilizados */}
      <p className="representantes-aviso">
        Ambiente acadêmico demonstrativo — dados provisórios.
      </p>

      {/* Poder Executivo */}
      <section className="representantes-secao">

        <div className="representantes-secao-titulo">

          <h2>Poder Executivo</h2>

          <p>Gestão municipal</p>

        </div>

        {/* Listagem do prefeito e vice-prefeito */}
        <div className="representantes-executivo">

          {executivo.map(representante => (

            <RepresentanteCard
              key={representante.id}
              representante={representante}
            />

          ))}

          {executivo.length === 0 && (
            <p>Nenhum representante cadastrado.</p>
          )}

        </div>

      </section>

      {/* Separação entre os poderes */}
      <hr className="representantes-divisor" />

      {/* Poder Legislativo */}
      <section className="representantes-secao">

        <div className="representantes-legislativo-cabecalho">

          <div className="representantes-secao-titulo">

            <h2>Poder Legislativo</h2>

            <p>Câmara Municipal de Formosa</p>

          </div>

          {/* Contagem automática dos vereadores */}
          <div className="representantes-contagem">

            <strong>{legislativo.length}</strong>

            {legislativo.length === 1
              ? ' vereador cadastrado'
              : ' vereadores cadastrados'}

          </div>

        </div>

        {legislativo.length > 0 ? (

          /* Estrutura do carrossel */
          <div className="representantes-carrossel">

            {/* Seta para a esquerda */}
            <button
              type="button"
              className="carrossel-seta"
              onClick={() => moverCarrossel(-1)}
              aria-label="Vereadores anteriores"
            >

              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>

            </button>

            {/* Listagem horizontal dos vereadores */}
            <div
              className="representantes-legislativo"
              ref={carrosselRef}
              tabIndex={0}
              aria-label="Lista de vereadores"
            >

              {vereadoresOrdenados.map(representante => (

                <RepresentanteCard
                  key={representante.id}
                  representante={representante}
                />

              ))}

            </div>

            {/* Seta para a direita */}
            <button
              type="button"
              className="carrossel-seta"
              onClick={() => moverCarrossel(1)}
              aria-label="Próximos vereadores"
            >

              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>

            </button>

          </div>

        ) : (

          <p className="representantes-vazio">
            Nenhum vereador cadastrado.
          </p>

        )}

        {/* Orientação para o usuário */}
        {legislativo.length > 0 && (
          <p className="carrossel-orientacao">
            Utilize as setas ou deslize lateralmente para
            conhecer os demais vereadores.
          </p>
        )}

      </section>

    </section>
  )
}

export default Representantes