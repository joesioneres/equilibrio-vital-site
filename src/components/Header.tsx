import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { clinica, navegacao } from '../config/clinica'
import { mensagemGeral, whatsappLink } from '../lib/whatsapp'
import { secaoHref } from '../lib/navegacao'

export default function Header() {
  const [aberto, setAberto] = useState(false)

  // Fecha o menu com a tecla Esc, ao redimensionar para desktop e trava a rolagem enquanto aberto
  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    const aoRedimensionar = () => window.innerWidth >= 1024 && setAberto(false)
    document.addEventListener('keydown', aoTeclar)
    window.addEventListener('resize', aoRedimensionar)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      window.removeEventListener('resize', aoRedimensionar)
      document.body.style.overflow = ''
    }
  }, [aberto])

  const fechar = () => setAberto(false)

  return (
    <header className="sticky top-0 z-40 border-b border-verde-claro bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="/" className="flex items-center gap-3" aria-label="Clínica Equilíbrio Vital, página inicial">
          <img src="/images/logo.png" alt="" className="h-12 w-auto" width={43} height={45} />
          <span className="font-serif text-lg font-semibold leading-tight text-esmeralda-escuro sm:text-xl">
            {clinica.nomeCurto}
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-6 text-[15px] lg:flex">
          {navegacao.map((item) => (
            <a
              key={item.id}
              href={item.id === 'inicio' ? secaoHref('inicio') : secaoHref(item.id)}
              className="text-tinta transition-colors hover:text-esmeralda"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(mensagemGeral)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-esmeralda px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-esmeralda-escuro sm:px-5"
          >
            Agendar
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-esmeralda-escuro hover:bg-verde-suave lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {aberto && (
        <nav
          id="menu-mobile"
          aria-label="Menu principal"
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-verde-claro bg-white px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {navegacao.map((item) => (
              <li key={item.id} className="border-b border-verde-claro/70">
                <a
                  href={item.id === 'inicio' ? secaoHref('inicio') : secaoHref(item.id)}
                  onClick={fechar}
                  className="block py-4 text-lg text-tinta hover:text-esmeralda"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink(mensagemGeral)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={fechar}
            className="mt-6 block rounded-full bg-esmeralda px-6 py-3.5 text-center font-semibold text-white"
          >
            Agendar pelo WhatsApp
          </a>
        </nav>
      )}
    </header>
  )
}
