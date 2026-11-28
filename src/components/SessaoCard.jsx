/* Componente responsável por exibir uma sessão legislativa */

const mesesAbreviados = [
  'JAN', 'FEV', 'MAR', 'ABR',
  'MAI', 'JUN', 'JUL', 'AGO',
  'SET', 'OUT', 'NOV', 'DEZ'
]

function SessaoCard({ sessao }) {

  // Separa os elementos da data.
  const [ano, mes, dia] = sessao.data.split('-')

  // Define a classe conforme a situação da sessão.
  const classesSituacao = {
    'Agendada': 'agendada',
    'Em andamento': 'andamento',
    'Realizada': 'realizada',
    'Cancelada': 'cancelada'
  }

  return (
    <article className="sessao-card">

      {/* Cabeçalho da sessão */}
      <div className="sessao-cabecalho">

        {/* Indicador visual da data */}
        <div className="sessao-data">

          <strong>{dia}</strong>

          <span>
            {mesesAbreviados[Number(mes) - 1]}
          </span>

          <small>{ano}</small>

        </div>

        {/* Informações principais */}
        <div className="sessao-informacoes">

          <span className={
            `sessao-status ${
              classesSituacao[sessao.situacao] || ''
            }`
          }>
            {sessao.situacao}
          </span>

          <h3>{sessao.titulo}</h3>

          <p>
            Horário: {sessao.horario}
          </p>

          <p>{sessao.local}</p>

        </div>

      </div>

      {/* Pautas da sessão */}
      <div className="sessao-pautas">

        <h4>
          Pautas de votação ({sessao.pautas.length})
        </h4>

        {sessao.pautas.length > 0 ? (

          <ul>

            {sessao.pautas.map(pauta => (

              <li key={pauta.id}>

                <strong>{pauta.numero}</strong>

                <span>{pauta.titulo}</span>

              </li>

            ))}

          </ul>

        ) : (

          <p>Nenhuma pauta divulgada até o momento.</p>

        )}

      </div>

      {/* Área de transmissão */}
      <div className="sessao-transmissao">

        {sessao.linkTransmissao &&
         sessao.situacao !== 'Cancelada' ? (

          <a
            href={sessao.linkTransmissao}
            target="_blank"
            rel="noopener noreferrer"
            className="sessao-youtube"
          >

            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.3V8.7l5.7 3.3Z" />
            </svg>

            {sessao.situacao === 'Realizada'
              ? 'Assistir à gravação'
              : 'Acompanhar transmissão'}

            <span>↗</span>

          </a>

        ) : (

          <div className="sessao-sem-transmissao">

            {sessao.situacao === 'Cancelada'
              ? 'Sessão cancelada.'
              : 'Link da transmissão ainda não divulgado.'}

          </div>

        )}

      </div>

    </article>
  )
}

export default SessaoCard