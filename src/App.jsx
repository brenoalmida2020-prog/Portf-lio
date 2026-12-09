import { useCallback, useState } from 'react'
import Intro from './components/Intro.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Servicos from './components/Servicos.jsx'
import Habilidades from './components/Habilidades.jsx'
import Projetos from './components/Projetos.jsx'
import Experiencia from './components/Experiencia.jsx'
import Contato from './components/Contato.jsx'
import Footer from './components/Footer.jsx'

// A introdução aparece uma vez por visita e é pulada se o sistema pedir menos animação
function deveMostrarIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem('intro-vista')
  } catch {
    return true
  }
}

export default function App() {
  const [intro, setIntro] = useState(deveMostrarIntro)

  const terminar = useCallback(() => {
    try {
      sessionStorage.setItem('intro-vista', '1')
    } catch {
      // navegador sem armazenamento: a introdução só aparece de novo
    }
    setIntro(false)
  }, [])

  return (
    <>
      {intro && <Intro aoTerminar={terminar} />}
      <div inert={intro}>
      <Header />
      <main>
        <Hero />
        <Servicos />
        <Habilidades />
        <Projetos />
        <Experiencia />
        <Contato />
      </main>
      <Footer />
      </div>
    </>
  )
}
