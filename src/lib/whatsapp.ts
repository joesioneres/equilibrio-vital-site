import { clinica } from '../config/clinica'

/** Monta um link wa.me com a mensagem codificada corretamente. */
export function whatsappLink(mensagem: string): string {
  return `https://wa.me/${clinica.whatsappNumero}?text=${encodeURIComponent(mensagem)}`
}

export const mensagemGeral =
  'Olá! Conheci a Clínica Equilíbrio Vital pelo site e gostaria de informações sobre agendamento de atendimento. Poderiam me orientar sobre disponibilidade e valores?'

export function mensagemEspecialidade(especialidade: string): string {
  return `Olá! Conheci a Clínica Equilíbrio Vital pelo site e gostaria de informações sobre atendimento em ${especialidade}. Poderiam me orientar sobre disponibilidade e valores?`
}

export const mensagemProfissional =
  'Olá! Conheci a Clínica Equilíbrio Vital pelo site e gostaria de informações sobre agendamento de atendimento com um profissional. Poderiam me orientar sobre disponibilidade e valores?'
