import { Link } from 'react-router-dom'
import { MapPin, MessageCircle } from 'lucide-react'
import { clinica, especialidades, navegacao } from '../config/clinica'
import { mensagemGeral, whatsappLink } from '../lib/whatsapp'
import { secaoHref } from '../lib/navegacao'

const ano = new Date().getFullYear()

export default function Footer() {

  return (
    <footer className="bg-esmeralda-escuro text-white/90">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="" className="h-14 w-auto rounded bg-white/95 p-1" width={43} height={45} />
            <span className="font-serif text-xl font-semibold text-white">{clinica.nomeCurto}</span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/80">{clinica.apresentacao}</p>
          {clinica.instagram && (
            <a
              href={clinica.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white hover:underline"
            >
              Siga no Instagram
            </a>
          )}
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-dourado">Links rápidos</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navegacao.map((item) => (
              <li key={item.id}>
                <a href={secaoHref(item.id)} className="hover:text-white hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-dourado">Especialidades</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {especialidades.map((esp) => (
              <li key={esp.id}>
                <a href={secaoHref('especialidades')} className="hover:text-white hover:underline">
                  {esp.nome}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-dourado">Contato</h2>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-dourado" aria-hidden="true" />
              <span>
                {clinica.endereco.logradouro} – {clinica.endereco.bairro}
                <br />
                {clinica.endereco.cidade} – {clinica.endereco.uf}
              </span>
            </li>
            <li className="flex gap-3">
              <MessageCircle size={18} className="mt-0.5 shrink-0 text-dourado" aria-hidden="true" />
              <a
                href={whatsappLink(mensagemGeral)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                WhatsApp: {clinica.whatsappExibicao}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 pb-24 text-sm text-white/75 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
          <p>© {ano} {clinica.nome}. Todos os direitos reservados.</p>
          <Link to="/politica-de-privacidade" className="hover:text-white hover:underline">
            Política de privacidade
          </Link>
        </div>
      </div>
    </footer>
  )
}
