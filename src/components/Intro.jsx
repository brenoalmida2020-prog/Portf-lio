import { useEffect } from 'react'
import simbolo from '../assets/btech-simbolo.png'
import nome from '../assets/btech-nome.png'

const DURACAO = 2600 // milissegundos

export default function Intro({ aoTerminar }) {
  useEffect(() => {
    const tempo = setTimeout(aoTerminar, DURACAO)
    const tecla = (e) => e.key === 'Escape' && aoTerminar()
    window.addEventListener('keydown', tecla)
    return () => {
      clearTimeout(tempo)
      window.removeEventListener('keydown', tecla)
    }
  }, [aoTerminar])

  return (
    <button type="button" autoFocus onClick={aoTerminar} aria-label="Pular introdução" className="intro">
      <img src={simbolo} alt="" className="intro-simbolo w-32 sm:w-40" />
      <img src={nome} alt="Btech" className="intro-nome mt-5 w-56 sm:w-64" />
      <span className="intro-frase mt-6 text-lg tracking-widest sm:text-2xl">TECNOLOGIA &amp; INOVAÇÃO</span>
      <span className="intro-barra mt-8" />
    </button>
  )
}
