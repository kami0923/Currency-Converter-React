import { useEffect, useState } from 'react'
import { fetchRates } from '../lib/api'

const KEY = 'currency-rates:'

function readSaved(code) {
  try {
    return JSON.parse(localStorage.getItem(KEY + code))
  } catch {
    return null
  }
}

function save(code, info) {
  try {
    localStorage.setItem(KEY + code, JSON.stringify(info))
  } catch {
    // Storage is full or switched off. The converter still works without it.
  }
}

/**
 * Loads the rates for one currency.
 * status: 'loading' | 'ready' | 'saved' (couldn't load, showing the last saved rates) | 'error'
 */
function useCurrencyInfo(currency) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null })
  const key = `${currency}:${attempt}`

  useEffect(() => {
    const controller = new AbortController()

    fetchRates(currency, controller.signal)
      .then((info) => {
        if (controller.signal.aborted) return
        save(currency, info)
        setResult({ key, status: 'ready', ...info })
      })
      .catch(() => {
        if (controller.signal.aborted) return
        const saved = readSaved(currency)
        setResult(saved ? { key, status: 'saved', ...saved } : { key, status: 'error' })
      })

    return () => controller.abort()
  }, [currency, key])

  const retry = () => setAttempt((n) => n + 1)

  // Never pair one currency's amount with another currency's rates.
  if (result.key !== key) return { status: 'loading', rates: null, date: null, retry }
  return { status: result.status, rates: result.rates ?? null, date: result.date ?? null, retry }
}

export default useCurrencyInfo
