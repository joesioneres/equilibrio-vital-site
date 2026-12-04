import { Brain, BookOpen, Puzzle, Target, ArrowRight, CalendarCheck } from 'lucide-react'
import { especialidades, type Especialidade } from '../config/clinica'
import { mensagemEspecialidade, whatsappLink } from '../lib/whatsapp'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const icones: Record<Especialidade['icone'], typeof Brain> = {
  brain: Brain,
  book: BookOpen,
  puzzle: Puzzle,
  target: Target,
}

export default function Specialties() {
  return (
    <section id="especialidades" className="bg-areia py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="Especialidades"
            titulo="Cuidado especializado em cada área"
            texto="Cada especialidade tem atendimento próprio. Escolha a sua e fale diretamente com a clínica."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {especialidades.map((esp, i) => {
            const Icone = icones[esp.icone]
            return (
              <Reveal key={esp.id} className="h-full">
                <article
                  id={esp.id}
                  className="group flex h-full flex-col rounded-2xl border border-verde-claro bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-dourado/50 hover:shadow-xl hover:shadow-esmeralda-escuro/5"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-verde-suave text-esmeralda transition-colors group-hover:bg-esmeralda group-hover:text-white">
                    <Icone size={26} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl">{esp.nome}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-tinta-suave">{esp.descricao}</p>

                  <div className="mt-7 flex flex-col gap-3">
                    <a
                      href="#servicos"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-esmeralda/40 px-5 py-2.5 text-sm font-semibold text-esmeralda hover:bg-verde-suave"
                    >
                      Saiba mais
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                    <a
                      href={whatsappLink(mensagemEspecialidade(esp.nome))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-esmeralda px-5 py-2.5 text-sm font-semibold text-white hover:bg-esmeralda-escuro"
                    >
                      <CalendarCheck size={16} aria-hidden="true" />
                      Agendar atendimento
                    </a>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
