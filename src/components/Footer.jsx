import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-linha">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
        <Logo />
        <p className="text-base text-suave">Tecnologia e inovação. © {new Date().getFullYear()} Breno Almeida</p>
      </div>
    </footer>
  )
}
