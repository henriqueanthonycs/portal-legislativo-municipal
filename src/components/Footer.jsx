import './Footer.css'

/* Componente responsável pelo rodapé do portal */
function Footer() {
  return (
    <footer className="footer">
        <p>
            Portal Legislativo Municipal
            <span className="footer-separador">|</span>
            Desenvolvido por <strong>Henrique Anthony</strong>
        </p>
    </footer>
  )
}

export default Footer