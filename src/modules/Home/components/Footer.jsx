import React from 'react'
import './Home.css'

export const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Marca */}
        <div className="footer-section">
          <h2 className="footer-logo">GreenShip 🌎</h2>
          <p>
            Conectamos el mundo con envíos rápidos, seguros y confiables.
            Transportamos tus paquetes a más de 120 países.
          </p>
        </div>

        {/* Servicios */}
        <div className="footer-section">
          <h3>Servicios</h3>
          <ul>
            <li>✈ Envíos Internacionales</li>
            <li>📦 Paquetería Nacional</li>
            <li>🚚 Carga Empresarial</li>
            <li>🔒 Envíos Seguros</li>
          </ul>
        </div>

        {/* Contacto */}
        <div className="footer-section">
          <h3>Contacto</h3>
          <ul>
            <li>📍 Medellín, Colombia</li>
            <li>📞 +57 300 123 4567</li>
            <li>✉ soporte@greenship.com</li>
          </ul>
        </div>

        {/* Redes */}
        <div className="footer-section">
          <h3>Síguenos</h3>
          <div className="social-icons">
            <span>🌐</span>
            <span>📘</span>
            <span>📸</span>
            <span>🐦</span>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 GreenShip | Todos los derechos reservados
      </div>

    </footer>
  )
}

export default Footer;