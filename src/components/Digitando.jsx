import { useEffect, useState } from 'react'

const reduzido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Escreve cada frase letra por letra, apaga e passa para a próxima
export default function Digitando({ frases }) {
  const parado = reduzido()
  const [i, setI] = useState(0)
  const [n, setN] = useState(parado ? frases[0].length : 0)
  const [apagando, setApagando] = useState(false)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (parado) return
    const frase = frases[i]
    let atraso = apagando ? 35 : 85
    if (!apagando && n === frase.length) atraso = 1800
    if (apagando && n === 0) atraso = 300
    const tempo = setTimeout(() => {
      if (document.querySelector('.intro')) return setTick((x) => x + 1) // espera a introdução sair
      if (!apagando && n < frase.length) setN(n + 1)
      else if (!apagando) setApagando(true)
      else if (n > 0) setN(n - 1)
      else {
        setApagando(false)
        setI((i + 1) % frases.length)
      }
    }, atraso)
    return () => clearTimeout(tempo)
  }, [n, i, apagando, tick, frases, parado])

  return (
    <p className="mt-6 min-h-[1lh] text-2xl font-bold text-azul-claro sm:text-3xl">
      <span className="sr-only">{frases.join(', ')}</span>
      <span aria-hidden="true">{frases[i].slice(0, n)}</span>
      <span aria-hidden="true" className="animate-pulse">|</span>
    </p>
  )
}
