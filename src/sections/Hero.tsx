import { CalendarCheck, ChevronRight } from 'lucide-react'
import { clinica } from '../config/clinica'
import { mensagemGeral, whatsappLink } from '../lib/whatsapp'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-gradient-to-b from-white to-verde-suave">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 lg:grid-cols-2 lg:gap-16 lg:pb-28 lg:pt-24">
        <div className="order-2 lg:order-1">
          <p className="inline-flex items-center gap-2 rounded-full border border-dourado/40 bg-white px-4 py-1.5 text-sm font-medium text-esmeralda-escuro">
            <span className="h-1.5 w-1.5 rounded-full bg-dourado" aria-hidden="true" />
            {clinica.endereco.cidade} – {clinica.endereco.uf}
          </p>

          <h1 className="mt-6 text-4xl leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
            Seu bem-estar emocional merece cuidado e atenção.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-tinta-suave">
            Na {clinica.nome}, oferecemos acolhimento, acompanhamento especializado e cuidado humanizado para cada fase
            da vida.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#especialidades"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-esmeralda px-7 py-3.5 font-semibold text-esmeralda transition-colors hover:bg-esmeralda hover:text-white"
            >
              Conheça nossos serviços
              <ChevronRight size={18} aria-hidden="true" />
            </a>
            <a
              href={whatsappLink(mensagemGeral)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-esmeralda px-7 py-3.5 font-semibold text-white shadow-lg shadow-esmeralda/20 transition-colors hover:bg-esmeralda-escuro"
            >
              <CalendarCheck size={18} aria-hidden="true" />
              Agende pelo WhatsApp
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative">
            <div
              className="absolute -inset-3 -z-10 rounded-[2rem] bg-verde-claro/70 lg:-inset-4"
              aria-hidden="true"
            />
            <img
              src="/images/sala-azul.jpg"
              alt="Sala de atendimento da clínica com poltronas azuis e mural de flores"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl shadow-esmeralda-escuro/10"
              width={1600}
              height={1200}
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
