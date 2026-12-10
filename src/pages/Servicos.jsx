import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import CabecalhoPagina from '../components/CabecalhoPagina.jsx'
import Secao from '../components/Secao.jsx'
import Revelar from '../components/Revelar.jsx'
import Tags from '../components/Tags.jsx'
import Faq from '../components/Faq.jsx'
import ChamadaFinal from '../components/ChamadaFinal.jsx'
import { servicos } from '../data/servicos.js'
import { pacotes } from '../data/pacotes.js'
import useTitulo from '../lib/useTitulo.js'

export default function Servicos() {
  useTitulo('Serviços')

  return (
    <>
      <CabecalhoPagina
        titulo="Serviços"
        texto="Do desenho da interface à publicação, tudo no mesmo lugar: menos intermediários e mais clareza do começo ao fim."
      />

      <Secao titulo="Frentes de trabalho">
        <div className="divide-y divide-linha border-y border-linha">
          {servicos.map(({ slug, icone: Icone, titulo, descricao, itens }) => (
            <Revelar key={slug}>
              <article className="grid gap-6 py-10 md:grid-cols-[4rem_1.3fr_1fr]">
                <Icone className="size-10 text-azul" aria-hidden="true" />
                <div>
                  <h3 className="text-2xl font-bold leading-tight">{titulo}</h3>
                  <p className="mt-3 max-w-xl text-suave">{descricao}</p>
                  <Link to={`/contato?servico=${slug}`} className="mt-5 inline-block font-bold text-azul-claro underline-offset-4 hover:underline">
                    Pedir orçamento deste serviço
                  </Link>
                </div>
                <div>
                  <p className="mb-3 font-bold">Inclui</p>
                  <Tags itens={itens} />
                </div>
              </article>
            </Revelar>
          ))}
        </div>
      </Secao>

      <div className="border-y border-linha bg-painel">
        <Secao titulo="Formas de contratar" texto="Escolha o ponto de partida. O escopo final é combinado na proposta.">
          <div className="grid gap-5 md:grid-cols-3">
            {pacotes.map((p, i) => (
              <Revelar key={p.nome} atraso={i * 120} className="flex">
                <article className="cartao flex w-full flex-col border border-linha bg-fundo p-7">
                  <h3 className="text-2xl font-bold">{p.nome}</h3>
                  <p className="mt-2 mb-5 text-suave">{p.descricao}</p>
                  <ul className="mt-auto space-y-2">
                    {p.inclui.map((item) => (
                      <li key={item} className="flex gap-2">
                        <Check className="mt-1 size-5 shrink-0 text-azul-claro" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Revelar>
            ))}
          </div>
        </Secao>
      </div>

      <Faq />

      <ChamadaFinal />
    </>
  )
}
