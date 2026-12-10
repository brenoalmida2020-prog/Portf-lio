import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'

const links = [
  ['/', 'Início'],
  ['/servicos', 'Serviços'],
  ['/portfolio', 'Portfólio'],
  ['/sobre', 'Sobre'],
  ['/contato', 'Contato'],
]

const classeLink = ({ isActive }) =>
  `py-2 font-semibold md:border-b-2 md:py-1 ${isActive ? 'border-azul text-white' : 'border-transparent text-suave hover:text-azul-claro'}`

export default function Header() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-linha bg-fundo/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" aria-label="Btech, página inicial" onClick={() => setAberto(false)}>
          <Logo />
        </Link>
        <button
          type="button"
          className="p-2 md:hidden"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          aria-controls="menu"
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? <X /> : <Menu />}
        </button>
        <nav
          id="menu"
          aria-label="Principal"
          className={`${aberto ? 'flex' : 'hidden'} absolute inset-x-0 top-18 flex-col border-b border-linha bg-fundo px-5 py-3 md:static md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(([to, texto]) => (
            <NavLink key={to} to={to} end={to === '/'} className={classeLink} onClick={() => setAberto(false)}>
              {texto}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
