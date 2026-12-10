import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import Tags from './Tags.jsx'
import Hexagonos from './Hexagonos.jsx'
import simbolo from '../assets/btech-simbolo.png'

export default function CartaoProjeto({ projeto: p }) {
  return (
    <article className="cartao flex h-full w-full flex-col border border-linha bg-painel">
      <div className="relative aspect-video overflow-hidden border-b border-linha bg-black">
        {p.imagem ? (
          <img src={p.imagem} alt={`Tela do projeto ${p.titulo}`} loading="lazy" className="size-full object-cover object-top" />
        ) : (
          <>
            <Hexagonos className="absolute -right-8 -top-4 w-64 opacity-60" />
            <img src={simbolo} alt="" className="absolute left-6 bottom-5 h-12 w-auto opacity-90" />
          </>
        )}
      </div>
      <div className="flex grow flex-col p-6">
        <p className="text-base font-bold text-azul">{p.status}</p>
        <h3 className="mt-1 text-2xl font-bold leading-tight">{p.titulo}</h3>
        <p className="mt-3 mb-5 grow text-suave">{p.descricao}</p>
        <Tags itens={p.tags} />
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-bold text-azul-claro">
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
              Ver no ar <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
              <FaGithub aria-hidden="true" /> Código
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
