export default function Secao({ id, titulo, texto, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
      <h2 className="text-4xl md:text-5xl">{titulo}</h2>
      {texto && <p className="mt-3 max-w-xl text-suave">{texto}</p>}
      <div className="mt-12">{children}</div>
    </section>
  )
}
