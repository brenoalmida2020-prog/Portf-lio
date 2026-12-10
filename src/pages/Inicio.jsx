import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Hexagonos from '../components/Hexagonos.jsx'
import Digitando from '../components/Digitando.jsx'
import Secao from '../components/Secao.jsx'
import Revelar from '../components/Revelar.jsx'
import CartaoProjeto from '../components/CartaoProjeto.jsx'
import ChamadaFinal from '../components/ChamadaFinal.jsx'
import { servicos } from '../data/servicos.js'
import { processo } from '../data/processo.js'
import { projetosVisiveis } from '../data/projetos.js'
import { botaoPrimario, botaoSecundario } from '../lib/estilos.js'
import useTitulo from '../lib/useTitulo.js'

const frases = ['Sites profissionais', 'Landing pages', 'Sistemas sob medida', 'Publicação e manutenção']

export default function Inicio() {
  useTitulo()

  return (
    <>
      <section className="relative overflow-hidden border-b border-linha">
        <Hexagonos className="pointer-events-none absolute -right-24 top-16 w-[34rem] opacity-40 md:right-0 md:opacity-100" />
        <div className="relative mx-auto flex min-h-[90svh] max-w-6xl flex-col justify-center px-5 pt-28 pb-16 sm:px-8">
          <h1 className="max-w-4xl text-5xl sm:text-6xl md:text-7xl">Transformando ideias em soluções digitais</h1>
          <Digitando frases={frases} />
          <p className="mt-6 max-w-xl text-xl text-suave">
            A Btech cria sites, landing pages e sistemas sob medida para o seu negócio, da interface ao servidor, com testes e publicação incluídos.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/contato" className={botaoPrimario}>Pedir orçamento</Link>
            <Link to="/portfolio" className={botaoSecundario}>Ver portfólio</Link>
          </div>
          <p className="mt-8 text-suave">
            É recrutador?{' '}
            <Link to="/sobre" className="font-bold text-azul-claro underline-offset-4 hover:underline">Conheça o Breno, por trás da Btech</Link>
          </p>
        </div>
      </section>

      <Secao titulo="O que a Btech faz" texto="Quatro frentes que cobrem o caminho da ideia até o projeto no ar.">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {servicos.map(({ slug, icone: Icone, titulo, resumo }, i) => (
            <Revelar key={slug} atraso={i * 100}>
              <Icone className="size-9 text-azul" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold leading-tight">{titulo}</h3>
              <p className="mt-2 text-suave">{resumo}</p>
            </Revelar>
          ))}
        </div>
        <Link to="/servicos" className="mt-10 inline-flex items-center gap-2 font-bold text-azul-claro underline-offset-4 hover:underline">
          Ver todos os serviços <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Secao>

      <div className="border-y border-linha bg-painel">
        <Secao titulo="Como funciona" texto="Um caminho simples, com você participando das decisões.">
          <ol className="grid gap-8 md:grid-cols-5">
            {processo.map((etapa, i) => (
              <Revelar key={etapa.titulo} atraso={i * 100}>
                <li className="border-t-2 border-azul pt-4">
                  <p className="text-3xl font-extrabold text-azul">{i + 1}</p>
                  <h3 className="mt-1 text-xl font-bold leading-tight">{etapa.titulo}</h3>
                  <p className="mt-2 text-suave">{etapa.texto}</p>
                </li>
              </Revelar>
            ))}
          </ol>
        </Secao>
      </div>

      <Secao titulo="Projetos recentes" texto="Trabalhos que mostram como as soluções funcionam na prática.">
        <div className={`grid gap-5 md:grid-cols-2 ${projetosVisiveis.length > 2 ? 'lg:grid-cols-3' : ''}`}>
          {projetosVisiveis.map((p, i) => (
            <Revelar key={p.titulo} atraso={i * 120} className="flex">
              <CartaoProjeto projeto={p} />
            </Revelar>
          ))}
        </div>
        <Link to="/portfolio" className="mt-10 inline-flex items-center gap-2 font-bold text-azul-claro underline-offset-4 hover:underline">
          Ver o portfólio completo <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Secao>

      <ChamadaFinal />
    </>
  )
}
