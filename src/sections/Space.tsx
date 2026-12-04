import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { galeria } from '../config/clinica'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

export default function Space() {
  const [ativa, setAtiva] = useState<number | null>(null)
  const total = galeria.length

  useEffect(() => {
    if (ativa === null) return
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAtiva(null)
      if (e.key === 'ArrowRight') setAtiva((i) => ((i ?? 0) + 1) % total)
      if (e.key === 'ArrowLeft') setAtiva((i) => ((i ?? 0) - 1 + total) % total)
    }
    document.addEventListener('keydown', aoTeclar)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      document.body.style.overflow = ''
    }
  }, [ativa, total])

  const foto = ativa !== null ? galeria[ativa] : null

  return (
    <section id="espaco" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="Nosso espaço"
            titulo="Acolhimento em cada ambiente"
            texto="Salas de atendimento, recepção e sala de espera pensadas para receber você com tranquilidade."
          />
        </Reveal>

        <ul className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 sm:auto-rows-[260px] lg:grid-cols-3">
          {galeria.map((item, i) => (
            <li
              key={item.src}
              className={`${item.formato === 'retrato' ? 'row-span-2' : ''} ${i === 0 ? 'lg:col-span-2' : ''}`}
            >
              <button
                type="button"
                onClick={() => setAtiva(i)}
                aria-label={`Ampliar foto: ${item.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl bg-verde-suave text-left"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-esmeralda-escuro/0 transition-colors duration-300 group-hover:bg-esmeralda-escuro/25" />
                <span className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-esmeralda opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ZoomIn size={18} aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {foto && ativa !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da foto"
          className="fixed inset-0 z-50 flex items-center justify-center bg-esmeralda-escuro/95 p-4"
          onClick={() => setAtiva(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={() => setAtiva(null)}
            aria-label="Fechar"
          >
            <X size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
            onClick={(e) => {
              e.stopPropagation()
              setAtiva((i) => ((i ?? 0) - 1 + total) % total)
            }}
            aria-label="Foto anterior"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <img
            src={foto.src}
            alt={foto.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85dvh] max-w-full rounded-xl object-contain shadow-2xl"
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
            onClick={(e) => {
              e.stopPropagation()
              setAtiva((i) => ((i ?? 0) + 1) % total)
            }}
            aria-label="Próxima foto"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
          <p className="absolute bottom-5 left-0 right-0 text-center text-sm text-white/80">
            {ativa + 1} de {total}
          </p>
        </div>
      )}
    </section>
  )
}
