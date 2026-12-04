import Reveal from '../components/Reveal'

/** Banner oficial de convênios e parcerias, enviado pela clínica. */
export default function Partners() {
  return (
    <section id="convenios" aria-labelledby="titulo-convenios" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 id="titulo-convenios" className="sr-only">
            Convênios e parcerias
          </h2>
          <img
            src="/images/convenios-parcerias.jpg"
            alt="Nossos convênios e parcerias: WebCard, Sintepp Parauapebas e Educação da rede privada"
            width={1019}
            height={200}
            loading="lazy"
            className="mx-auto w-full max-w-4xl rounded-2xl border border-verde-claro shadow-sm"
          />
        </Reveal>
      </div>
    </section>
  )
}
