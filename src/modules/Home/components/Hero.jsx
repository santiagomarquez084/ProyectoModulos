import React from 'react'
import './Home.css'

export const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-content">
        <h1>
          Envía al mundo con <span>rapidez y seguridad</span>
        </h1>

        <p>
          Conectamos Colombia con más de 120 países.
          Entregas rápidas, seguimiento en tiempo real y garantía total.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Cotizar Envío</button>
          <button className="btn-outline">Rastrear Paquete</button>
        </div>

        <div className="hero-stats">
          <div>
            <h3>+50K</h3>
            <p>Envíos Realizados</p>
          </div>
          <div>
            <h3>120+</h3>
            <p>Países Cubiertos</p>
          </div>
          <div>
            <h3>98%</h3>
            <p>Clientes Satisfechos</p>
          </div>
        </div>
      </div>

    </section>
  )
}

export default Hero;