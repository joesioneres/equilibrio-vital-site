import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { mensagemGeral, whatsappLink } from '../lib/whatsapp'

/**
 * Botão flutuante do WhatsApp. Fica no canto inferior direito, com tamanho compacto
 * no celular para não cobrir textos nem botões importantes.
 */
export default function WhatsAppFloat() {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 480)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  if (!visivel) return null

  return (
    <a
      href={whatsappLink(mensagemGeral)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a clínica pelo WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-13 items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 sm:bottom-5 sm:right-5 sm:px-5 sm:py-3 sm:text-base"
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
