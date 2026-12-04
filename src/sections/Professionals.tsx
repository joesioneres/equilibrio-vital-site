import { UserRound, CalendarCheck } from 'lucide-react'
import { profissionais } from '../config/clinica'
import { whatsappLink } from '../lib/whatsapp'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

export default function Professionals() {
  return (
    <section id="profissionais" className="bg-areia py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="Profissionais"
            titulo="Nossa equipe"
            texto="Psicólogas registradas no CRP que acompanham cada pessoa com atenção e cuidado individualizado."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {profissionais.map((p, i) => (
            <Reveal key={i} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-verde-claro bg-white p-7 shadow-sm">
                {p.foto ? (
                  <img
                    src={p.foto}
                    alt={`Foto de ${p.nome}`}
                    className="aspect-square w-32 rounded-full object-cover object-top"
                    width={128}
                    height={128}
                    loading="lazy"
                  />
                ) : (
                  <span
                    className="inline-flex aspect-square w-32 items-center justify-center rounded-full bg-verde-suave text-esmeralda"
                    aria-hidden="true"
                  >
                    <UserRound size={48} />
                  </span>
                )}

                <h3 className="mt-6 text-2xl">{p.nome}</h3>
                <p className="mt-1 font-semibold text-dourado">
                  {p.cargo} · {p.registro}
                </p>
                <ul className="mt-5 flex flex-1 flex-col gap-2 text-sm text-tinta-suave">
                  {p.areas.map((area) => (
                    <li key={area} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-esmeralda" aria-hidden="true" />
                      <span className="leading-snug">{area}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappLink(`Olá! Conheci a Clínica Equilíbrio Vital pelo site e gostaria de agendar atendimento com ${p.nome}. Poderiam me orientar sobre disponibilidade e valores?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-esmeralda px-5 py-2.5 text-sm font-semibold text-white hover:bg-esmeralda-escuro"
                >
                  <CalendarCheck size={16} aria-hidden="true" />
                  Agendar com {p.nome.split(' ')[0]}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
