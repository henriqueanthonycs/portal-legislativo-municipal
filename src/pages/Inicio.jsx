import './Inicio.css'

/* Componente responsável pela página inicial */
function Inicio() {
  return (
    <section className="inicio">

      {/* Título da página inicial */}
      <h1>O que você procura?</h1>

      <p>Consulte informações legislativas do município de Formosa.</p>

      {/* Formulário de pesquisa */}
      <form className="inicio-pesquisa">

        {/* Campo de pesquisa */}
        <div className="inicio-barra-pesquisa">
          <input
            type="search"
            placeholder="Digite o que deseja encontrar..."
            aria-label="Pesquisar no portal"
          />

          <button type="submit">Pesquisar</button>
        </div>

        {/* Área de filtros */}
        <div className="inicio-filtros">

          {/* Filtro por categoria */}
          <div className="inicio-filtro">
            <label htmlFor="categoria">Categoria</label>

            <select id="categoria">
              <option value="">Todas as categorias</option>
              <option value="leis">Leis Municipais</option>
              <option value="projetos">Projetos de Lei</option>
              <option value="representantes">Representantes</option>
              <option value="agenda">Agenda Legislativa</option>
              <option value="peticoes">Petições Populares</option>
            </select>
          </div>

          {/* Filtro por ano */}
          <div className="inicio-filtro">
            <label htmlFor="ano">Ano</label>

            <select id="ano">
              <option value="">Todos os anos</option>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
          </div>

        </div>
      </form>

    </section>
  )
}

export default Inicio