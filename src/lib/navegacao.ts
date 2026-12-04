/** Link para uma seção da página inicial, funcionando também a partir de outras rotas e do arquivo HTML único. */
export function secaoHref(id: string): string {
  const naInicial =
    window.location.protocol === 'file:' ||
    window.location.protocol === 'about:' ||
    window.location.pathname === '/'
  return naInicial ? `#${id}` : `/#${id}`
}
