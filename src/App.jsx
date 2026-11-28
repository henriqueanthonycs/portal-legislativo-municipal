import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Inicio from './pages/Inicio'
import Leis from './pages/Leis'
import Projeto from './pages/Projeto'
import Representantes from './pages/Representantes'
import Agenda from './pages/Agenda'
import Peticoes from './pages/Peticoes'
import Login from './pages/Login'
import Administracao from './pages/Administracao'
import './App.css'

function App() {
  return (
    <BrowserRouter>

      <Header />

      {/* Área responsável pela exibição das páginas */}
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/leis" element={<Leis />} />
          <Route path="/projetos" element={<Projeto />} />
          <Route path="/representantes" element={<Representantes />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/peticoes" element={<Peticoes />} />
          <Route path="/login" element={<Login />} />
          <Route path="/administracao" element={<Administracao />} />
        </Routes>
      </main>

      <Footer />

    </BrowserRouter>
  )
}

export default App