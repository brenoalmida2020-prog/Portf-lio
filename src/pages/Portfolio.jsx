import CabecalhoPagina from '../components/CabecalhoPagina.jsx'
import Revelar from '../components/Revelar.jsx'
import CartaoProjeto from '../components/CartaoProjeto.jsx'
import ChamadaFinal from '../components/ChamadaFinal.jsx'
import { projetosVisiveis } from '../data/projetos.js'
import useTitulo from '../lib/useTitulo.js'

export default function Portfolio() {
  useTitulo('Portfólio')

  return (
    <>
      <CabecalhoPagina
        titulo="Portfólio"
        texto="Projetos desenvolvidos por Breno Almeida, com o código aberto para quem quiser ver como foram feitos."
      />
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className={`grid gap-5 md:grid-cols-2 ${projetosVisiveis.length > 2 ? 'lg:grid-cols-3' : ''}`}>
          {projetosVisiveis.map((p, i) => (
            <Revelar key={p.titulo} atraso={i * 120} className="flex">
              <CartaoProjeto projeto={p} />
            </Revelar>
          ))}
        </div>
      </section>
      <ChamadaFinal />
    </>
  )
}
