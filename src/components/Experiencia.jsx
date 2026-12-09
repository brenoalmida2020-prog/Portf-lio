import Revelar from './Revelar.jsx'
import Secao from './Secao.jsx'
import { experiencias } from '../data/experiencias.js'

export default function Experiencia() {
  return (
    <Secao id="experiencia" titulo="Trajetória">
      <ol className="divide-y divide-linha border-y border-linha">
        {experiencias.map((e, i) => (
          <li key={e.cargo}>
            <Revelar atraso={i * 120} className="grid gap-2 py-7 md:grid-cols-[12rem_1fr]">
            <p className="font-bold text-azul">{e.periodo}</p>
            <div>
              <h3 className="text-2xl font-bold">{e.cargo}</h3>
              <p className="font-semibold">{e.local}</p>
              <p className="mt-2 max-w-2xl text-suave">{e.descricao}</p>
            </div>
            </Revelar>
          </li>
        ))}
      </ol>
    </Secao>
  )
}
