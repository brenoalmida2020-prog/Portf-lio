import { useCallback, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Intro from './components/Intro.jsx'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Servicos from './pages/Servicos.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Sobre from './pages/Sobre.jsx'
import Contato from './pages/Contato.jsx'

// A introdução aparece uma vez por visita e é pulada se o sistema pedir menos animação
function deveMostrarIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem('intro-vista')
  } catch {
    return true
  }
}

function NaoEncontrada() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-44 pb-32 sm:px-8">
      <h1 className="text-5xl">Página não encontrada</h1>
      <p className="mt-4 text-suave">O endereço não existe. Use o menu para voltar ao site.</p>
    </div>
  )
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
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Inicio />} />
              <Route path="servicos" element={<Servicos />} />
              <Route path="portfolio" element={<Portfolio />} />
              <Route path="sobre" element={<Sobre />} />
              <Route path="contato" element={<Contato />} />
              <Route path="*" element={<NaoEncontrada />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}
