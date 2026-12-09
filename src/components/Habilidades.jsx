import Revelar from './Revelar.jsx'
import Secao from './Secao.jsx'
import Tags from './Tags.jsx'
import { habilidades } from '../data/habilidades.js'

export default function Habilidades() {
  return (
    <Secao id="habilidades" titulo="Habilidades e tecnologias">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {habilidades.map((h, i) => (
          <Revelar key={h.nome} atraso={i * 120} className="flex">
          <div className="cartao w-full flex flex-col border-t-2 border-azul pt-4">
            <h3 className="text-2xl font-bold">{h.nome}</h3>
            <p className="mt-2 mb-4 grow text-suave">{h.descricao}</p>
            <Tags itens={h.tags} />
          </div>
          </Revelar>
        ))}
      </div>
    </Secao>
  )
}
