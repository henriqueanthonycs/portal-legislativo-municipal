import { useState } from 'react'

/* Componente responsável por exibir cada representante */

function RepresentanteCard({ representante }) {

  // Armazena possíveis erros no carregamento da fotografia.
  const [erroFoto, setErroFoto] = useState(false)

  return (
    <article className="representante-card">

      {/* Fotografia do representante */}
      <div className="representante-foto">

        {representante.foto && !erroFoto ? (

          <img
            src={representante.foto}
            alt={representante.nome}
            loading="lazy"
            onError={() => setErroFoto(true)}
          />

        ) : (

          /* Ícone padrão quando não houver fotografia */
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
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
          </svg>

        )}

      </div>

      {/* Cargo do representante */}
      <span className="representante-cargo">
        {representante.cargo}
      </span>

      {/* Nome do representante */}
      <h3>{representante.nome}</h3>

      {/* Partido político */}
      <p className="representante-partido">
        {representante.partido}
      </p>

      {/* Período do mandato */}
      <div className="representante-mandato">
        Mandato: {representante.inicioMandato} – {representante.fimMandato}
      </div>

    </article>
  )
}

export default RepresentanteCard