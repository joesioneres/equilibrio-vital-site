import { clinica } from '../config/clinica'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

export default function About() {
  return (
    <section id="sobre" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="A clínica"
            titulo="Saúde emocional com cuidado individualizado"
            texto={clinica.apresentacao}
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal className="lg:col-span-2">
            <article className="rounded-2xl border border-verde-claro bg-areia p-8 lg:p-10">
              <h3 className="text-2xl">Nossa história</h3>
              <p className="mt-4 text-lg leading-relaxed text-tinta-suave">{clinica.historia}</p>
            </article>
          </Reveal>

          <Reveal className="h-full">
            <article className="h-full rounded-2xl border border-verde-claro bg-areia p-8">
              <h3 className="text-2xl">Nossa missão</h3>
              <p className="mt-4 leading-relaxed text-tinta-suave">{clinica.missao}</p>
            </article>
          </Reveal>

          <Reveal className="h-full">
            <article className="h-full rounded-2xl border border-verde-claro bg-areia p-8">
              <h3 className="text-2xl">Nossa visão</h3>
              <p className="mt-4 leading-relaxed text-tinta-suave">{clinica.visao}</p>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-2">
            <article className="rounded-2xl border border-verde-claro bg-white p-8 lg:p-10">
              <h3 className="text-2xl">Nossos valores</h3>
              <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                {clinica.valores.map((v) => (
                  <li key={v.titulo} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-dourado" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-esmeralda-escuro">{v.titulo}</p>
                      <p className="mt-1 text-[15px] leading-relaxed text-tinta-suave">{v.descricao}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-2">
            <article className="rounded-2xl bg-esmeralda p-8 text-white lg:p-10">
              <h3 className="text-2xl text-white">Nosso compromisso</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/90">{clinica.compromisso}</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
