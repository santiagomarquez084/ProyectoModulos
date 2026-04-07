import React from 'react'
import './Home.css'
import Logo from '../../../shared/assets/Logo.webp'
import { Link } from 'react-router-dom'

export const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="nav-list">

        <li className="logo-item">
          <img src={Logo} alt="Logo" width="50px" />
          <span className="brand-name">GreenShip</span>
        </li>

        <div className="nav-links">
          <li>
            <Link to="/nosotros">Nosotros</Link>
          </li>

          <li>
            <Link to="/login" className="nav-button">Iniciar Sesión</Link>
          </li>
        </div>

      </ul>
    </nav>
  )
}

export default Navbar;