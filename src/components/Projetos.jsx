import Revelar from './Revelar.jsx'
import { ExternalLink } from 'lucide-react'
import Secao from './Secao.jsx'
import Tags from './Tags.jsx'
import { projetos } from '../data/projetos.js'

export default function Projetos() {
  return (
    <Secao id="projetos" titulo="Projetos em destaque">
      <div className="grid gap-5 md:grid-cols-3">
        {projetos.map((p, i) => (
          <Revelar key={p.titulo} atraso={i * 120} className="flex">
          <article className="cartao w-full flex flex-col border border-linha bg-painel p-6">
            <p className="text-base font-bold text-azul">{p.status}</p>
            <h3 className="mt-2 text-2xl font-bold leading-tight">{p.titulo}</h3>
            <p className="mt-3 mb-5 grow text-suave">{p.descricao}</p>
            <Tags itens={p.tags} />
            <a href={p.github} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-bold text-azul-claro underline-offset-4 hover:underline">
              Ver no GitHub <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </article>
          </Revelar>
        ))}
      </div>
    </Secao>
  )
}
