/* Componente responsável pela exibição dos projetos */

function ProjetoCard({
  projeto,
  favoraveis,
  contrarios,
  onConsultar
}) {

  // Formata a data para o padrão brasileiro.
  const dataFormatada = projeto.dataApresentacao
    .split('-')
    .reverse()
    .join('/')

  // Define a classe CSS conforme a situação.
  const classesSituacao = {
    'Em tramitação': 'tramitacao',
    'Aprovado': 'aprovado',
    'Rejeitado': 'rejeitado',
    'Arquivado': 'arquivado'
  }

  return (
    <article className="projeto-card">

      {/* Número e situação do projeto */}
      <div className="projeto-card-cabecalho">

        <span className="projeto-numero">
          Projeto de Lei nº {projeto.numero}/{projeto.ano}
        </span>

        <span className={
          `projeto-status ${classesSituacao[projeto.situacao]}`
        }>
          {projeto.situacao}
        </span>

      </div>

      {/* Título e descrição */}
      <h2>{projeto.titulo}</h2>

      <p>{projeto.ementa}</p>

      {/* Informações complementares */}
      <div className="projeto-informacoes">
        <span>Autoria: {projeto.autor}</span>
        <span>•</span>
        <span>{projeto.assunto}</span>
        <span>•</span>
        <span>{dataFormatada}</span>
      </div>

      {/* Rodapé do card */}
      <div className="projeto-card-rodape">

        <div className="projeto-avaliacoes">

          <span className="projeto-favoravel">
            Favoráveis: {favoraveis}
          </span>

          <span className="projeto-contrario">
            Contrários: {contrarios}
          </span>

        </div>

        <button
          type="button"
          className="projeto-consultar"
          onClick={() => onConsultar(projeto)}
        >
          Consultar projeto →
        </button>

      </div>

    </article>
  )
}

export default ProjetoCard