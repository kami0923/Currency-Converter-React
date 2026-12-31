// Shown first in the picker, and used on its own if the full list can't load.
export const COMMON = {
  usd: 'US Dollar',
  pkr: 'Pakistani Rupee',
  eur: 'Euro',
  gbp: 'British Pound',
  aed: 'Emirati Dirham',
  sar: 'Saudi Riyal',
  inr: 'Indian Rupee',
  cny: 'Chinese Yuan',
  jpy: 'Japanese Yen',
  cad: 'Canadian Dollar',
  aud: 'Australian Dollar',
  try: 'Turkish Lira',
}

const INKS = [
  '#1b5743', // green
  '#8a2f4f', // claret
  '#24408e', // blue
  '#97401f', // rust
  '#543082', // violet
  '#0d586e', // petrol
  '#6a4a14', // bronze
]

const OWN_INK = { usd: 0, pkr: 1, eur: 2, gbp: 4, aed: 3, sar: 5, inr: 6 }

export function seedOf(code) {
  return [...code].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 9973, 7)
}

function inkIndex(code) {
  return OWN_INK[code] ?? seedOf(code) % INKS.length
}

// The two notes always get different inks, so the halves stay easy to tell apart.
export function inkPair(from, to) {
  const a = inkIndex(from)
  let b = inkIndex(to)
  if (a === b) b = (b + 1) % INKS.length
  return [INKS[a], INKS[b]]
}
