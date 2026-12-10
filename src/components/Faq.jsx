import { useEffect, useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Secao from './Secao.jsx'
import Revelar from './Revelar.jsx'
import { faq } from '../data/faq.js'

function Pergunta({ p, r }) {
  const [aberta, setAberta] = useState(false)
  const id = useId()

  return (
    <div className="border-b border-linha">
      <h4>
        <button
          type="button"
          aria-expanded={aberta}
          aria-controls={id}
          onClick={() => setAberta((v) => !v)}
          className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-bold hover:text-azul-claro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul"
        >
          {p}
          <ChevronDown aria-hidden="true" className={`size-5 shrink-0 text-azul transition-transform duration-300 motion-reduce:transition-none ${aberta ? 'rotate-180' : ''}`} />
        </button>
      </h4>
      <div
        id={id}
        inert={!aberta}
        className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${aberta ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-5 text-suave">{r}</p>
        </div>
      </div>
    </div>
  )
}

export default function Faq() {
  // Dados estruturados: ajudam o Google a entender as perguntas da página.
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.flatMap((g) => g.itens).map(({ p, r }) => ({
        '@type': 'Question',
        name: p,
        acceptedAnswer: { '@type': 'Answer', text: r },
      })),
    })
    document.head.appendChild(script)
    return () => { script.remove() }
  }, [])

  return (
    <Secao id="duvidas" titulo="Dúvidas frequentes" texto="O que mais perguntam antes de pedir um orçamento. Não achou a sua? É só chamar no WhatsApp.">
      <div className="grid gap-12 md:grid-cols-2">
        {faq.map(({ grupo, itens }, i) => (
          <Revelar key={grupo} atraso={i * 80}>
            <h3 className="mb-2 text-2xl font-bold">{grupo}</h3>
            <div className="border-t border-linha">
              {itens.map((item) => <Pergunta key={item.p} {...item} />)}
            </div>
          </Revelar>
        ))}
      </div>
    </Secao>
  )
}
