import { NavLink } from 'react-router-dom'
import logo from '../assets/logo-portal.png'
import './Header.css'

function Header() {
  return (
    <header className="header">

      <div className="header-login">
        <NavLink to="/login">Entrar</NavLink>
      </div>

      <nav className="header-menu">

        <NavLink to="/" end>Início</NavLink>
        <NavLink to="/leis">Leis</NavLink>
        <NavLink to="/projetos">Projetos</NavLink>

        <img
          src={logo}
          alt="Portal Legislativo Municipal"
          className="header-logo"
        />

        <NavLink to="/representantes">Representantes</NavLink>
        <NavLink to="/agenda">Agenda</NavLink>
        <NavLink to="/peticoes">Petições</NavLink>

      </nav>

    </header>
  )
}

export default Header