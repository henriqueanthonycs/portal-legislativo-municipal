import { Link } from 'react-router-dom'

function Login() {
  return (
    <section className="inicio">
      <h1 style={{ fontSize: 'clamp(28px, 5vw, 44px)' }}>Entrar na plataforma</h1>
      <p>A autenticação gov.br não está disponível nesta versão demonstrativa.</p>
      <Link to="/" style={{ color: 'var(--azul-petroleo)', fontWeight: 600 }}>Voltar ao início</Link>
    </section>
  )
}

export default Login
