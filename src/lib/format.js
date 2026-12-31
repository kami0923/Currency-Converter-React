// Keeps only digits and one decimal point. Returns null when the text isn't an amount.
export function cleanAmount(text) {
  const plain = text.replace(/[,\s]/g, '')
  return /^\d{0,15}(\.\d{0,8})?$/.test(plain) ? plain : null
}

// Turns a result back into something the amount field accepts.
export function toAmountText(value) {
  if (value >= 1e15) return '999999999999999'
  const text = value.toFixed(value >= 1 ? 2 : 8)
  return text.replace(/\.?0+$/, '') || '0'
}

export function formatMoney(value) {
  if (!Number.isFinite(value)) return '–'
  if (value === 0) return '0'
  if (value < 1e-8) return 'under 0.00000001'
  if (value >= 1e15) return value.toExponential(4).replace('e+', ' × 10^')
  // Small results need more decimals, or a real amount would read as 0.00.
  const digits = value >= 1 ? 2 : Math.min(10, 3 - Math.floor(Math.log10(value)))
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: value >= 1 ? 2 : 0,
    maximumFractionDigits: digits,
  }).format(value)
}

export function formatRate(value) {
  if (!Number.isFinite(value)) return '–'
  if (value > 0 && value < 1e-8) return 'under 0.00000001'
  return new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format(value)
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
