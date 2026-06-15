// Gera uma cor estável a partir do nome (mesma pessoa = mesma cor)
const PALETA = [
  '#1d3a8a', '#1d7a4d', '#8a4b1d', '#6b1d8a',
  '#1d6f8a', '#8a1d3a', '#4b1d8a', '#8a7a1d',
]

export function corDoNome(nome = '') {
  let soma = 0
  for (let i = 0; i < nome.length; i++) soma += nome.charCodeAt(i)
  return PALETA[soma % PALETA.length]
}

export function iniciais(nome = '') {
  const partes = nome.trim().split(/\s+/).filter(Boolean)
  if (partes.length === 0) return '?'
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase()
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase()
}
