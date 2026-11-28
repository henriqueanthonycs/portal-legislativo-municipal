/* Componente reutilizável para exibir uma lei */

function LeiCard({ lei, onConsultar }) {

  // Formata a data para o padrão brasileiro.
  const dataFormatada = lei.dataPublicacao
    .split('-')
    .reverse()
    .join('/')

  return (
    <article className="lei-card">

      <div className="lei-card-cabecalho">

        <span className="lei-numero">
          Lei nº {lei.numero}/{lei.ano}
        </span>

        <span className={
          lei.situacao === 'Vigente'
            ? 'lei-status vigente'
            : 'lei-status revogada'
        }>
          {lei.situacao}
        </span>

      </div>

      <h2>{lei.titulo}</h2>

      <p>{lei.ementa}</p>

      <div className="lei-card-rodape">

        <div className="lei-informacoes">
          <span>{dataFormatada}</span>
          <span className="lei-separador">•</span>
          <span>{lei.assunto}</span>
        </div>

        <button
          type="button"
          className="lei-consultar"
          onClick={() => onConsultar(lei)}
        >
          Consultar lei →
        </button>

      </div>

    </article>
  )
}

export default LeiCard