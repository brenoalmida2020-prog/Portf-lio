import Hexagonos from './Hexagonos.jsx'

export default function CabecalhoPagina({ titulo, texto }) {
  return (
    <div className="relative overflow-hidden border-b border-linha">
      <Hexagonos className="pointer-events-none absolute -right-20 top-8 w-96 opacity-30 md:right-0 md:opacity-60" />
      <div className="relative mx-auto max-w-6xl px-5 pt-36 pb-14 sm:px-8 md:pt-44 md:pb-20">
        <h1 className="max-w-3xl text-4xl sm:text-5xl md:text-6xl">{titulo}</h1>
        {texto && <p className="mt-5 max-w-2xl text-xl text-suave">{texto}</p>}
      </div>
    </div>
  )
}
