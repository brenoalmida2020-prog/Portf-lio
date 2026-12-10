import { Link } from 'react-router-dom'
import { FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa'
import Logo from './Logo.jsx'
import { contato, linkWhatsapp } from '../data/contato.js'

const redes = [
  ['WhatsApp', linkWhatsapp('Olá, Breno! Vim pelo site da Btech.'), FaWhatsapp],
  ['LinkedIn', contato.linkedin, FaLinkedin],
  ['GitHub', contato.github, FaGithub],
]

export default function Footer() {
  return (
    <footer className="border-t border-linha">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-suave">Soluções digitais sob medida: sites, landing pages e sistemas.</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-col gap-2 text-suave">
          <Link to="/servicos" className="hover:text-azul-claro">Serviços</Link>
          <Link to="/portfolio" className="hover:text-azul-claro">Portfólio</Link>
          <Link to="/sobre" className="hover:text-azul-claro">Sobre o Breno</Link>
          <Link to="/contato" className="hover:text-azul-claro">Contato</Link>
        </nav>
        <div>
          <ul className="flex gap-4">
            {redes.map(([nome, href, Icone]) => (
              <li key={nome}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={nome} className="text-white hover:text-azul-claro">
                  <Icone className="size-7" />
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${contato.email}`} className="mt-4 block break-all text-suave hover:text-azul-claro">{contato.email}</a>
        </div>
      </div>
      <p className="border-t border-linha px-5 py-5 text-center text-base text-suave">
        © {new Date().getFullYear()} Btech, de Breno Almeida
      </p>
    </footer>
  )
}
