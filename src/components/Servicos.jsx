import Revelar from './Revelar.jsx'
import Secao from './Secao.jsx'
import Tags from './Tags.jsx'
import { servicos } from '../data/servicos.js'
import { linkWhatsapp } from '../data/contato.js'

export default function Servicos() {
  return (
    <Secao id="servicos" titulo="Transformando ideias em soluções" texto="Serviços da Btech, do desenho da interface à publicação.">
      <div className="grid gap-5 md:grid-cols-2">
        {servicos.map(({ icone: Icone, titulo, descricao, itens }, i) => (
          <Revelar key={titulo} atraso={i * 120} className="flex">
          <article className="cartao w-full flex flex-col border border-linha bg-painel p-7">
            <Icone className="size-9 text-azul" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-bold leading-tight">{titulo}</h3>
            <p className="mt-2 mb-5 text-suave">{descricao}</p>
            <Tags itens={itens} />
            <a
              href={linkWhatsapp(`Olá, Breno! Quero um orçamento de: ${titulo}.`)}
              target="_blank"
              rel="noreferrer"
              className="mt-auto pt-6 font-bold text-azul-claro underline-offset-4 hover:underline"
            >
              Pedir orçamento
            </a>
          </article>
          </Revelar>
        ))}
      </div>
    </Secao>
  )
}
