import { useEffect, useState } from 'react'

export default function Digitando({ texto }) {
  const [letras, setLetras] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? texto.length : 0,
  )

  useEffect(() => {
    if (letras >= texto.length) return
    const tempo = setTimeout(() => {
      // espera a introdução sair da tela antes de começar
      setLetras((n) => (document.querySelector('.intro') ? n : n + 1))
    }, 90)
    const espera = setInterval(() => {
      if (!document.querySelector('.intro')) setLetras((n) => n || 1)
    }, 200)
    return () => {
      clearTimeout(tempo)
      clearInterval(espera)
    }
  }, [letras, texto])

  return (
    <p className="mt-4 min-h-[2lh] text-2xl font-bold sm:min-h-[1lh] sm:text-3xl" aria-label={texto}>
      <span aria-hidden="true">{texto.slice(0, letras)}</span>
      <span aria-hidden="true" className="animate-pulse text-azul">|</span>
    </p>
  )
}