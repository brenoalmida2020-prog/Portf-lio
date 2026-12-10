import { Link } from 'react-router-dom'
import { botaoPrimario, botaoSecundario } from '../lib/estilos.js'
import { linkWhatsapp } from '../data/contato.js'

export default function ChamadaFinal() {
  return (
    <section className="border-t border-linha bg-painel">
      <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8 md:py-20">
        <h2 className="text-3xl md:text-5xl">Tem um projeto em mente?</h2>
        <p className="mx-auto mt-4 max-w-xl text-suave">Conte a ideia e receba uma proposta. A primeira conversa é sem compromisso.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/contato" className={botaoPrimario}>Pedir orçamento</Link>
          <a href={linkWhatsapp('Olá, Breno! Quero conversar sobre um projeto.')} target="_blank" rel="noreferrer" className={botaoSecundario}>
            Chamar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
