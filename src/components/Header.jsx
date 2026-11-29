import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/logo-portal.png'
import loginGov from '../assets/login-gov.png'
import './Header.css'

function Header() {
  const [compacto, setCompacto] = useState(false)

  // Diminui o cabeçalho quando a página é rolada.
  useEffect(() => {
    function acompanharScroll() { setCompacto(window.scrollY > 70) }
    acompanharScroll()
    window.addEventListener('scroll', acompanharScroll, { passive: true })
    return () => window.removeEventListener('scroll', acompanharScroll)
  }, [])

  return (
    <div className="header-espaco">
    <header className={`header ${compacto ? 'header-compacto' : ''}`}>

      <div className="header-login">
        <NavLink to="/login">
          <img
            src={loginGov}
            alt="Entrar com gov.br (simulação)"
            className="login-gov"
          />
        </NavLink>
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
    </div>
  )
}

export default Header