import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'

const links = [
  ['#servicos', 'Serviços'],
  ['#habilidades', 'Habilidades'],
  ['#projetos', 'Projetos'],
  ['#experiencia', 'Experiência'],
  ['#contato', 'Contato'],
]

export default function Header() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-linha bg-fundo/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" aria-label="Ir para o início" onClick={() => setAberto(false)}>
          <Logo />
        </a>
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
          className={`${aberto ? 'flex' : 'hidden'} absolute inset-x-0 top-18 flex-col border-b border-linha bg-fundo px-5 py-3 md:static md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(([href, texto]) => (
            <a key={href} href={href} className="py-2 font-semibold text-suave hover:text-azul-claro" onClick={() => setAberto(false)}>
              {texto}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
