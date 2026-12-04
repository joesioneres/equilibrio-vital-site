type Props = {
  eyebrow: string
  titulo: string
  texto?: string
  alinhamento?: 'esquerda' | 'centro'
  claro?: boolean
}

/** Cabeçalho padrão das seções: rótulo dourado, título e texto opcional. */
export default function SectionHeading({ eyebrow, titulo, texto, alinhamento = 'esquerda', claro = false }: Props) {
  const centro = alinhamento === 'centro'
  return (
    <header className={`max-w-2xl ${centro ? 'mx-auto text-center' : ''}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dourado">{eyebrow}</p>
      <h2 className={`mt-3 text-3xl sm:text-4xl ${claro ? 'text-white' : ''}`}>{titulo}</h2>
      {texto && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${claro ? 'text-white/85' : 'text-tinta-suave'}`}>
          {texto}
        </p>
      )}
    </header>
  )
}
