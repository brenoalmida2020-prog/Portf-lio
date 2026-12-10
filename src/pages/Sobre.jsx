import { FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa'
import CabecalhoPagina from '../components/CabecalhoPagina.jsx'
import Secao from '../components/Secao.jsx'
import Revelar from '../components/Revelar.jsx'
import Tags from '../components/Tags.jsx'
import ChamadaFinal from '../components/ChamadaFinal.jsx'
import { habilidades } from '../data/habilidades.js'
import { experiencias } from '../data/experiencias.js'
import { contato, linkWhatsapp } from '../data/contato.js'
import { botaoSecundario } from '../lib/estilos.js'
import useTitulo from '../lib/useTitulo.js'

export default function Sobre() {
  useTitulo('Sobre')

  return (
    <>
      <CabecalhoPagina titulo="Quem está por trás da Btech" />

      <Secao titulo="Breno Almeida" className="pb-8 md:pb-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="max-w-2xl space-y-5 text-xl text-suave">
            <p>
              Sou desenvolvedor Full-Stack e estudante de Engenharia de Software. Atuo da interface ao servidor: crio telas responsivas, desenvolvo a lógica da aplicação e organizo o banco de dados para entregar soluções web completas.
            </p>
            <p>
              Minha base é o front-end, e venho evoluindo no back-end, com conhecimento básico em Java e MySQL. Aberto a estágios, freelas e conversas sobre tecnologia.
            </p>
          </div>
          <div className="space-y-3">
            <a href={contato.linkedin} target="_blank" rel="noreferrer" className={`${botaoSecundario} w-full`}><FaLinkedin aria-hidden="true" /> LinkedIn</a>
            <a href={contato.github} target="_blank" rel="noreferrer" className={`${botaoSecundario} w-full`}><FaGithub aria-hidden="true" /> GitHub</a>
            <a href={linkWhatsapp('Olá, Breno! Vi o seu perfil no site da Btech.')} target="_blank" rel="noreferrer" className={`${botaoSecundario} w-full`}><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
          </div>
        </div>
      </Secao>

      <Secao titulo="Habilidades e tecnologias">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {habilidades.map((h, i) => (
            <Revelar key={h.nome} atraso={(i % 4) * 100} className="flex">
              <div className="flex w-full flex-col border-t-2 border-azul pt-4">
                <h3 className="text-2xl font-bold">{h.nome}</h3>
                <p className="mt-2 mb-4 grow text-suave">{h.descricao}</p>
                <Tags itens={h.tags} />
              </div>
            </Revelar>
          ))}
        </div>
      </Secao>

      <Secao titulo="Trajetória">
        <ol className="divide-y divide-linha border-y border-linha">
          {experiencias.map((e) => (
            <li key={e.cargo} className="grid gap-2 py-7 md:grid-cols-[12rem_1fr]">
              <p className="font-bold text-azul">{e.periodo}</p>
              <div>
                <h3 className="text-2xl font-bold">{e.cargo}</h3>
                <p className="font-semibold">{e.local}</p>
                <p className="mt-2 max-w-2xl text-suave">{e.descricao}</p>
              </div>
            </li>
          ))}
        </ol>
      </Secao>

      <ChamadaFinal />
    </>
  )
}
