import { CheckCircle2 } from 'lucide-react'
import { servicos } from '../config/clinica'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

export default function Services() {
  return (
    <section id="servicos" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Serviços e atendimentos"
            titulo="Como podemos ajudar"
            texto="Atendimentos pensados para crianças, adolescentes, adultos e famílias. Não prometemos resultados ou curas: o objetivo é acolher e acompanhar cada pessoa."
          />
        </Reveal>

        <Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {servicos.map((servico) => (
              <li
                key={servico}
                className="flex items-start gap-3 rounded-xl border border-verde-claro bg-areia px-5 py-4 text-tinta"
              >
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-esmeralda" aria-hidden="true" />
                <span className="leading-snug">{servico}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
