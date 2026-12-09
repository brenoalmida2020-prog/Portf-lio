import { FaWhatsapp, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa'
import Secao from './Secao.jsx'
import { contato, linkWhatsapp } from '../data/contato.js'

const canais = [
  ['WhatsApp', linkWhatsapp('Olá, Breno! Vi seu portfólio e quero conversar.')],
  ['E-mail', `mailto:${contato.email}`],
  ['LinkedIn', contato.linkedin],
  ['GitHub', contato.github],
]

export default function Contato() {
  return (
    <Secao id="contato" titulo="Vamos construir algo?" texto="Aberto a estágios, freelas e conversas sobre tecnologia.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {canais.map(([nome, href]) => (
          <li key={nome}>
            <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })} className="block border border-azul px-5 py-4 text-center text-xl font-bold hover:bg-azul/10">
              <span className="mr-3 inline-block align-middle">{({ WhatsApp: <FaWhatsapp />, 'E-mail': <FaEnvelope />, LinkedIn: <FaLinkedin />, GitHub: <FaGithub /> })[nome]}</span>{nome}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 break-all text-suave">{contato.email}</p>
    </Secao>
  )
}
