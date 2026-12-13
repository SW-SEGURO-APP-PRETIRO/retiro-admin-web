export function gatewayBase(): URL {
  const base = new URL(import.meta.env.VITE_API_BASE_URL || '/', window.location.origin)
  if (!['https:', 'http:'].includes(base.protocol) || base.username || base.password || base.search || base.hash) {
    throw new Error('Configuración del Gateway inválida')
  }
  if (import.meta.env.PROD && base.protocol !== 'https:') throw new Error('El Gateway requiere HTTPS')
  return base
}
