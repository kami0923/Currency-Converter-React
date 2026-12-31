// The first address is the one this project has always used. The second is the
// backup published by the same free service, for when the first is unreachable.
const SOURCES = [
  'https://latest.currency-api.pages.dev/v1',
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1',
]
const TIMEOUT = 8000

async function getJson(path, signal) {
  let lastError
  for (const source of SOURCES) {
    try {
      const response = await fetch(`${source}/${path}`, {
        signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT)]),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return await response.json()
    } catch (error) {
      if (signal.aborted) throw error
      lastError = error
    }
  }
  throw lastError
}

export async function fetchRates(code, signal) {
  const body = await getJson(`currencies/${code}.json`, signal)
  if (!body?.[code]) throw new Error('Unexpected response')
  return { date: body.date, rates: body[code] }
}

export function fetchNames(signal) {
  return getJson('currencies.json', signal)
}
