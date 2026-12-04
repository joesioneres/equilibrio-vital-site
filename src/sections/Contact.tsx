import { CalendarCheck, Clock, MapPin, Navigation } from 'lucide-react'
import { clinica } from '../config/clinica'
import { mensagemGeral, whatsappLink } from '../lib/whatsapp'
import Reveal from '../components/Reveal'

const enderecoCodificado = encodeURIComponent(clinica.enderecoCompleto)

export default function Contact() {
  return (
    <section id="contato" className="bg-esmeralda py-20 text-white lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E9D5A6]">Agende sua consulta</p>
              <h2 className="mt-3 text-3xl text-white sm:text-4xl">Fale com a gente pelo WhatsApp</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/85">
                Tire suas dúvidas e escolha o melhor horário para o seu atendimento.
              </p>

              <a
                href={whatsappLink(mensagemGeral)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-esmeralda-escuro shadow-lg transition-transform hover:scale-[1.02]"
              >
                <CalendarCheck size={18} aria-hidden="true" />
                Chamar no WhatsApp: {clinica.whatsappExibicao}
              </a>

              <ul className="mt-10 space-y-5 text-white/90">
                <li className="flex gap-3">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-[#E9D5A6]" aria-hidden="true" />
                  <span>
                    <strong className="block text-white">Endereço</strong>
                    {clinica.endereco.logradouro} – {clinica.endereco.bairro}
                    <br />
                    {clinica.endereco.cidade} – {clinica.endereco.uf}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Clock size={20} className="mt-0.5 shrink-0 text-[#E9D5A6]" aria-hidden="true" />
                  <span>
                    <strong className="block text-white">Horário de funcionamento</strong>
                    {clinica.horario || '[PENDENTE: horário a ser informado pela clínica]'}
                  </span>
                </li>
              </ul>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${enderecoCodificado}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-esmeralda-escuro"
              >
                <Navigation size={18} aria-hidden="true" />
                Traçar rota até a clínica
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-2xl">
              <iframe
                title={`Mapa: ${clinica.nome}, ${clinica.enderecoCompleto}`}
                src={`https://www.google.com/maps?q=${enderecoCodificado}&output=embed`}
                className="h-80 w-full rounded-2xl border-0 sm:h-[26rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <p className="px-3 py-3 text-sm text-tinta-suave">
                {clinica.endereco.logradouro} – {clinica.endereco.bairro}, {clinica.endereco.cidade} – {clinica.endereco.uf}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
