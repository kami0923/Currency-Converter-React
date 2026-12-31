import { useEffect, useState } from 'react'
import { fetchNames } from '../lib/api'
import { COMMON } from '../lib/currencies'

// Full names for every currency. Falls back to the common ones, so the picker is never empty.
// Asks again once rates have loaded, in case the first try failed.
function useCurrencyNames(online) {
  const [names, setNames] = useState(COMMON)

  useEffect(() => {
    if (names !== COMMON) return
    const controller = new AbortController()
    fetchNames(controller.signal)
      .then((all) => {
        if (!controller.signal.aborted) setNames({ ...all, ...COMMON })
      })
      .catch(() => {})
    return () => controller.abort()
  }, [online, names])

  return names
}

export default useCurrencyNames
