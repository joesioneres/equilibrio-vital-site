import { useEffect } from 'react'
import { clinica } from '../config/clinica'
import Header from '../components/Header'
import Footer from '../components/Footer'
import WhatsAppFloat from '../components/WhatsAppFloat'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Specialties from '../sections/Specialties'
import Services from '../sections/Services'
import Professionals from '../sections/Professionals'
import Space from '../sections/Space'
import Partners from '../sections/Partners'
import Contact from '../sections/Contact'

export default function Home() {
  useEffect(() => {
    document.title = `${clinica.nome} | Psicologia em ${clinica.endereco.cidade} – ${clinica.endereco.uf}`
  }, [])

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Specialties />
        <Services />
        <Professionals />
        <Space />
        <Partners />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
