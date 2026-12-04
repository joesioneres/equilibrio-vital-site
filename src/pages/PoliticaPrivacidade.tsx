/*
 * Modelo inicial de política de privacidade, alinhado à LGPD (Lei 13.709/2018).
 * ATENÇÃO: revisar com a clínica e com profissional jurídico antes da publicação.
 * Atualize a data e o texto sempre que houver mudança nas ferramentas do site.
 */
import { clinica } from '../config/clinica'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useEffect } from 'react'

export default function PoliticaPrivacidade() {
  useEffect(() => {
    document.title = `Política de privacidade | ${clinica.nome}`
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="bg-areia">
        <article className="mx-auto max-w-3xl px-5 py-16 leading-relaxed text-tinta lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dourado">Privacidade</p>
          <h1 className="mt-3 text-4xl">Política de privacidade</h1>
          <p className="mt-4 rounded-xl border border-dourado/40 bg-white px-4 py-3 text-sm text-tinta-suave">
            [PENDENTE: revisão jurídica e confirmação das ferramentas utilizadas antes da publicação.]
          </p>

          <div className="mt-10 space-y-8 text-[17px]">
            <section>
              <h2 className="text-2xl">1. Quem somos</h2>
              <p className="mt-3">
                A {clinica.nome} é responsável pelo tratamento das informações descritas nesta política. Endereço:{' '}
                {clinica.endereco.logradouro} – {clinica.endereco.bairro}, {clinica.endereco.cidade} – {clinica.endereco.uf}.
                Contato: WhatsApp {clinica.whatsappExibicao}.
              </p>
            </section>

            <section>
              <h2 className="text-2xl">2. Dados que tratamos</h2>
              <p className="mt-3">
                Este site não possui formulários de cadastro, área de login ou compra online. Quando você toca em um botão
                de WhatsApp, a conversa é aberta no seu aplicativo e os dados que você escolher enviar, como nome, número e
                mensagem, são usados apenas para responder ao seu contato.
              </p>
              <p className="mt-3">
                Recomendamos não enviar dados de saúde, documentos ou informações sensíveis pelo WhatsApp antes do
                agendamento. Essas informações devem ser compartilhadas durante o atendimento ou pelo canal indicado pela
                clínica.
              </p>
            </section>

            <section>
              <h2 className="text-2xl">3. Serviços de terceiros</h2>
              <p className="mt-3">
                O site utiliza serviços de terceiros para funcionalidades específicas: o Google Maps, para exibir o mapa e
                a rota, e o Google Fonts, para as tipografias. Ao carregar esses recursos, o provedor pode tratar dados
                técnicos, como endereço IP e cookies, conforme as políticas próprias dele, disponíveis em{' '}
                <a className="text-esmeralda underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                  policies.google.com/privacy
                </a>
                .
              </p>
              <p className="mt-3">
                [PENDENTE: confirmar se a clínica utiliza ferramentas de análise de acesso. Se utilizar, descreva aqui.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl">4. Finalidade e base legal</h2>
              <p className="mt-3">
                Os dados enviados por WhatsApp são tratados para responder a solicitações de informação e agendamento, com
                base nas hipóteses previstas na LGPD para atendimento de solicitações do titular.
              </p>
            </section>

            <section>
              <h2 className="text-2xl">5. Seus direitos</h2>
              <p className="mt-3">Nos termos do artigo 18 da LGPD, você pode solicitar a qualquer momento:</p>
              <ul className="mt-3 list-disc space-y-1 pl-6">
                <li>confirmação da existência de tratamento de seus dados;</li>
                <li>acesso, correção ou atualização das informações;</li>
                <li>anonimização, bloqueio ou eliminação de dados desnecessários;</li>
                <li>informação sobre compartilhamento de dados;</li>
                <li>revogação do consentimento, quando aplicável.</li>
              </ul>
              <p className="mt-3">
                Para exercer seus direitos, entre em contato pelo WhatsApp {clinica.whatsappExibicao}.
              </p>
            </section>

            <section>
              <h2 className="text-2xl">6. Atualizações</h2>
              <p className="mt-3">
                Esta política pode ser atualizada para refletir mudanças no site ou na legislação. A versão vigente é sempre
                a publicada nesta página.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
