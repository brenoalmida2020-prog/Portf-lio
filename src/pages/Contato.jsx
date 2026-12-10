import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FaWhatsapp, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa'
import CabecalhoPagina from '../components/CabecalhoPagina.jsx'
import { servicos } from '../data/servicos.js'
import { contato, linkWhatsapp } from '../data/contato.js'
import { botaoPrimario, campo } from '../lib/estilos.js'
import useTitulo from '../lib/useTitulo.js'

const canais = [
  ['WhatsApp', linkWhatsapp('Olá, Breno! Vim pelo site da Btech.'), FaWhatsapp],
  ['E-mail', `mailto:${contato.email}`, FaEnvelope],
  ['LinkedIn', contato.linkedin, FaLinkedin],
  ['GitHub', contato.github, FaGithub],
]

export default function Contato() {
  useTitulo('Contato')
  const [params] = useSearchParams()
  const inicial = servicos.find((s) => s.slug === params.get('servico'))?.titulo ?? ''
  const [nome, setNome] = useState('')
  const [servico, setServico] = useState(inicial)
  const [mensagem, setMensagem] = useState('')

  function enviar(e) {
    e.preventDefault()
    const texto = `Olá, Breno! Sou ${nome.trim()}. Tenho interesse em: ${servico || 'conversar sobre um projeto'}.${mensagem.trim() ? `\n\n${mensagem.trim()}` : ''}`
    window.open(linkWhatsapp(texto), '_blank', 'noopener')
  }

  return (
    <>
      <CabecalhoPagina titulo="Vamos construir algo?" texto="Conte a sua ideia. A mensagem é montada aqui e enviada pelo WhatsApp." />
      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 md:grid-cols-[1.2fr_1fr] md:py-24">
        <form onSubmit={enviar} className="space-y-5">
          <div>
            <label htmlFor="nome" className="mb-2 block font-bold">Seu nome</label>
            <input id="nome" required autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} className={campo} />
          </div>
          <div>
            <label htmlFor="servico" className="mb-2 block font-bold">Serviço de interesse</label>
            <select id="servico" value={servico} onChange={(e) => setServico(e.target.value)} className={campo}>
              <option value="">Ainda não sei, quero conversar</option>
              {servicos.map((s) => <option key={s.slug} value={s.titulo}>{s.titulo}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="mensagem" className="mb-2 block font-bold">Conte sobre o projeto</label>
            <textarea id="mensagem" rows={5} value={mensagem} onChange={(e) => setMensagem(e.target.value)} placeholder="O que você precisa, para quando e qualquer referência." className={campo} />
          </div>
          <button type="submit" className={botaoPrimario}><FaWhatsapp aria-hidden="true" /> Enviar pelo WhatsApp</button>
        </form>

        <div>
          <h2 className="text-2xl">Outros canais</h2>
          <ul className="mt-6 space-y-3">
            {canais.map(([nome, href, Icone]) => (
              <li key={nome}>
                <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })} className="flex items-center gap-3 border border-linha px-5 py-4 text-xl font-bold text-white hover:border-azul hover:bg-azul/10">
                  <Icone className="size-6" aria-hidden="true" />
                  {nome}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 break-all text-suave">{contato.email}</p>
          <Link to="/servicos#duvidas" className="mt-6 inline-block font-bold text-azul-claro underline-offset-4 hover:underline">
            Veja as dúvidas frequentes
          </Link>
        </div>
      </section>
    </>
  )
}
