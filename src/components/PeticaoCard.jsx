/* Componente reutilizável das petições populares */

function PeticaoCard({
  peticao,
  onConsultar,
  onParticipar
}) {

  // Formata a data para o padrão brasileiro.
  const dataFormatada = peticao.dataCriacao
    .split('-')
    .reverse()
    .join('/')

  // Verifica se a petição está aberta.
  const aberta = peticao.situacao === 'Aberta'

  return (
    <article className="peticao-card">

      {/* Cabeçalho da petição */}
      <div className="peticao-cabecalho">

        <span className="peticao-assunto">
          {peticao.assunto}
        </span>

        <span className={
          `peticao-status ${aberta ? 'aberta' : 'encerrada'}`
        }>
          {peticao.situacao}
        </span>

      </div>

      {/* Título da petição */}
      <button
        type="button"
        className="peticao-titulo-link"
        onClick={() => onConsultar(peticao)}
      >
        <h2>{peticao.titulo}</h2>
      </button>

      {/* Descrição da proposta */}
      <p className="peticao-descricao">
        {peticao.descricao}
      </p>

      {/* Informações da publicação */}
      <div className="peticao-informacoes">

        <span>
          Publicada em {dataFormatada}
        </span>

        <span>•</span>

        <span>{peticao.autor}</span>

      </div>

      {/* Área de participação */}
      <div className="peticao-rodape">

        <div className="peticao-interacoes">

          {/* Botão favorável */}
          <button
            type="button"
            className="peticao-interacao favoravel"
            disabled={!aberta}
            onClick={onParticipar}
            aria-label="Manifestar apoio à petição"
            title="Sou favorável"
          >

            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 10v12" />
              <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
            </svg>

            {peticao.favoraveis}

          </button>

          {/* Botão contrário */}
          <button
            type="button"
            className="peticao-interacao contrario"
            disabled={!aberta}
            onClick={onParticipar}
            aria-label="Manifestar oposição à petição"
            title="Sou contrário"
          >

            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <g transform="rotate(180 12 12)">
                <path d="M7 10v12" />
                <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
              </g>
            </svg>

            {peticao.contrarios}

          </button>

          {/* Botão de comentários */}
          <button
            type="button"
            className="peticao-interacao comentario"
            onClick={() => onConsultar(peticao)}
            aria-label="Consultar comentários"
            title="Comentários"
          >

            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z" />
            </svg>

            {peticao.comentarios.length}

          </button>

        </div>

        {/* Consulta completa da petição */}
        <button
          type="button"
          className="peticao-consultar"
          onClick={() => onConsultar(peticao)}
        >
          Consultar petição →
        </button>

      </div>

    </article>
  )
}

export default PeticaoCard