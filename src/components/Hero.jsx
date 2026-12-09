import Hexagonos from './Hexagonos.jsx'
import { linkWhatsapp } from '../data/contato.js'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden border-b border-linha">
      <Hexagonos className="pointer-events-none absolute -right-24 top-16 w-[34rem] opacity-40 md:right-0 md:opacity-100" />
      <div className="relative mx-auto flex min-h-[88svh] max-w-6xl flex-col justify-center px-5 pt-28 pb-16 sm:px-8">
        <p className="mb-4 text-xl font-semibold text-azul">Disponível para oportunidades</p>
        <h1 className="text-6xl sm:text-7xl md:text-8xl">Breno Almeida</h1>
        <p className="mt-4 text-2xl font-bold sm:text-3xl">Desenvolvedor Front-End</p>
        <p className="mt-6 max-w-xl text-xl text-suave">
          Estudante de Engenharia de Software. Crio sites, landing pages e portfólios responsivos,
          com interfaces modernas, e estou expandindo meus conhecimentos em Full-Stack.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href={linkWhatsapp('Olá, Breno! Vi seu portfólio e quero conversar.')} target="_blank" rel="noreferrer" className="bg-linear-to-r from-azul-claro to-azul-forte px-7 py-3 text-xl font-bold text-white hover:brightness-110">
            Falar no WhatsApp
          </a>
          <a href="#projetos" className="border border-azul px-7 py-3 text-xl font-bold hover:bg-azul/10">
            Ver projetos
          </a>
        </div>
      </div>
    </section>
  )
}
