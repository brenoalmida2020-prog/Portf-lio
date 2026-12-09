import { useEffect, useRef, useState } from 'react'

// Faz o item surgir quando entra na tela. "atraso" cria o efeito em sequência.
export default function Revelar({ atraso = 0, className = '', children }) {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        setVisivel(true)
        observador.disconnect()
      }
    }, { threshold: 0.15 })
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ transitionDelay: `${atraso}ms` }} className={`revelar ${visivel ? 'visivel' : ''} ${className}`}>
      {children}
    </div>
  )
}
