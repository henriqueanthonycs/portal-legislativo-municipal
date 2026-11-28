/* Componente reutilizável de calendário */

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

const diasSemana = [
  'Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'
]

function Calendario({
  mes,
  ano,
  sessoes,
  dataSelecionada,
  onSelecionarData,
  onAlterarMes
}) {

  // Descobre em qual dia da semana o mês começa.
  const primeiroDia = new Date(ano, mes, 1).getDay()

  // Descobre quantos dias existem no mês.
  const quantidadeDias = new Date(
    ano,
    mes + 1,
    0
  ).getDate()

  // Recupera a data atual.
  const hoje = new Date()

  // Cria uma lista com todos os dias do mês.
  const dias = Array.from(
    { length: quantidadeDias },
    (_, indice) => indice + 1
  )

  // Converte a data para o formato AAAA-MM-DD.
  function formatarData(dia) {
    return `${ano}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
  }

  return (
    <div className="agenda-calendario">

      {/* Cabeçalho do calendário */}
      <div className="calendario-cabecalho">

        <button
          type="button"
          className="calendario-seta"
          aria-label="Mês anterior"
          onClick={() => onAlterarMes(-1)}
        >
          &#10094;
        </button>

        <h2>{meses[mes]} {ano}</h2>

        <button
          type="button"
          className="calendario-seta"
          aria-label="Próximo mês"
          onClick={() => onAlterarMes(1)}
        >
          &#10095;
        </button>

      </div>

      {/* Organização dos dias em sete colunas */}
      <div className="calendario-grade">

        {/* Dias da semana */}
        {diasSemana.map(dia => (
          <span
            key={dia}
            className="calendario-semana"
          >
            {dia}
          </span>
        ))}

        {/* Espaços anteriores ao primeiro dia */}
        {Array.from(
          { length: primeiroDia },
          (_, indice) => (
            <span
              key={`vazio-${indice}`}
              className="calendario-vazio"
            />
          )
        )}

        {/* Geração dinâmica dos dias */}
        {dias.map(dia => {

          const data = formatarData(dia)

          // Verifica se existem sessões neste dia.
          const possuiSessao = sessoes.some(
            sessao => sessao.data === data
          )

          // Verifica se o dia está selecionado.
          const selecionado = dataSelecionada === data

          // Verifica se corresponde ao dia atual.
          const diaAtual =
            hoje.getDate() === dia &&
            hoje.getMonth() === mes &&
            hoje.getFullYear() === ano

          return (
            <button
              key={data}
              type="button"
              className={`
                calendario-dia
                ${possuiSessao ? 'possui-sessao' : ''}
                ${selecionado ? 'selecionado' : ''}
                ${diaAtual ? 'dia-atual' : ''}
              `}
              aria-label={
                `${dia} de ${meses[mes]} de ${ano}` +
                (possuiSessao ? ', possui sessão' : '')
              }
              aria-pressed={selecionado}
              onClick={() => onSelecionarData(
                selecionado ? '' : data
              )}
            >

              <span>{dia}</span>

              {possuiSessao && (
                <span className="calendario-indicador" />
              )}

            </button>
          )
        })}

      </div>

      {/* Legenda do calendário */}
      <div className="calendario-legenda">

        <span className="calendario-legenda-ponto" />

        <span>Sessão programada</span>

      </div>

      {/* Botão para remover a seleção */}
      <button
        type="button"
        className="calendario-mostrar-todas"
        onClick={() => onSelecionarData('')}
      >
        Mostrar todas as sessões do mês
      </button>

    </div>
  )
}

export default Calendario