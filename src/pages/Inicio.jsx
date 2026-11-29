import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Inicio.css'

/* Componente responsável pela página inicial */
function Inicio() {
  const navigate = useNavigate()
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('')
  const [ano, setAno] = useState('')
  const [aviso, setAviso] = useState('')

  // Identifica a categoria e envia a pesquisa pela URL.
  function pesquisar(evento) {
    evento.preventDefault()
    const texto = busca.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
    const regras = [
      ['projetos', /^(?:projetos?(?: de lei)?|pl)\b/],
      ['leis', /^leis?\b/],
      ['representantes', /^(?:representantes?|vereador(?:es)?|prefeit[oa]s?)\b/],
      ['agenda', /^(?:agenda|sessao|sessoes|votacao|votacoes)\b/],
      ['peticoes', /^(?:peticao|peticoes)\b/]
    ]
    const regra = regras.find(([, expressao]) => expressao.test(texto))
    const destino = categoria || regra?.[0]
    if (!destino) {
      setAviso('Selecione uma categoria para continuar a pesquisa.')
      return
    }
    const termo = regra?.[0] === destino && ['leis','projetos','agenda','peticoes'].includes(destino)
      ? texto.replace(regra[1], '').replace(/^\s*(?:sobre|de|do|da|nº|n°)\s+/,'').trim()
      : busca.trim()
    const parametros = new URLSearchParams({ pesquisar: '1' })
    if (termo) parametros.set('busca', termo)
    if (ano) parametros.set('ano', ano)
    navigate(`/${destino}?${parametros}`)
  }

  return (
    <section className="inicio">

      <h1>O que você procura?</h1>

      <p>Consulte informações legislativas do município de Formosa.</p>

      <form className="inicio-pesquisa" onSubmit={pesquisar}>

        <div className="inicio-barra-pesquisa">
          <input
            type="search" value={busca} onChange={e => { setBusca(e.target.value); setAviso('') }}
            placeholder="Digite o que deseja encontrar..."
            aria-label="Pesquisar no portal"
          />

          <button type="submit">Pesquisar</button>
        </div>

        <div className="inicio-filtros">

          <div className="inicio-filtro">
            <label htmlFor="categoria">Categoria</label>

            <select id="categoria" value={categoria} onChange={e => { setCategoria(e.target.value); setAviso('') }}>
              <option value="">Todas as categorias</option>
              <option value="leis">Leis Municipais</option>
              <option value="projetos">Projetos de Lei</option>
              <option value="representantes">Representantes</option>
              <option value="agenda">Agenda Legislativa</option>
              <option value="peticoes">Petições Populares</option>
            </select>
          </div>

          <div className="inicio-filtro">
            <label htmlFor="ano">Ano</label>

            <select id="ano" value={ano} onChange={e => setAno(e.target.value)}>
              <option value="">Todos os anos</option>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
          </div>

        </div>
      {aviso && <p role="alert" className="inicio-aviso">{aviso}</p>}
      </form>

    </section>
  )
}

export default Inicio