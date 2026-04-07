import React from 'react'
import Navbar from '../components/Navbar'
import { Footer } from '../components/Footer'
import  Hero from '../components/Hero'

const Us = () => {
  return (
    <>
      <Navbar />

      <section>
        <h1>Sobre Nosotros</h1>
        <p>
          Somos una empresa comprometida con la calidad,
          la innovación y la satisfacción de nuestros clientes.
        </p>
      </section>

      <Footer />
    </>
  )
}

export default Us