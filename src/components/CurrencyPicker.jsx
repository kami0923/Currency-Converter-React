import { useMemo, useRef, useState } from 'react'
import { COMMON } from '../lib/currencies'

function CurrencyPicker({ label, value, names, onChange }) {
  const dialog = useRef(null)
  const [query, setQuery] = useState('')

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    const codes = Object.keys(names)
    if (!q) {
      const rest = codes.filter((c) => !(c in COMMON)).sort()
      return [...Object.keys(COMMON), ...rest]
    }
    const rank = (c) => (c === q ? 0 : c in COMMON ? 1 : c.startsWith(q) ? 2 : 3)
    return codes
      .filter((c) => c.includes(q) || names[c].toLowerCase().includes(q))
      .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
  }, [names, query])

  const open = () => {
    setQuery('')
    dialog.current.showModal()
  }
  const choose = (code) => {
    dialog.current.close()
    onChange(code)
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={`${label}: ${names[value] || value.toUpperCase()}. Change currency`}
        className="flex min-h-12 max-w-full self-start items-center gap-3 rounded-full bg-white py-2 pl-5 pr-4 text-left text-ink transition hover:bg-white/90"
      >
        <span className="font-semibold">{value.toUpperCase()}</span>
        <span className="truncate text-quiet">{names[value]}</span>
        <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden="true">
          <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <dialog
        ref={dialog}
        aria-label={label}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(30rem,calc(100%-2rem))] overflow-hidden rounded-2xl bg-white p-0 text-ink shadow-2xl"
      >
        <div className="flex h-[min(36rem,80dvh)] flex-col">
          <form
            className="flex items-center gap-2 border-b border-rule p-4"
            onSubmit={(e) => {
              e.preventDefault()
              if (query.trim() && matches[0]) choose(matches[0])
            }}
          >
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or code"
              aria-label="Search currencies"
              className="min-h-11 w-full rounded-lg border border-rule px-4 text-base"
            />
            <button type="button" onClick={() => dialog.current.close()} className="min-h-11 shrink-0 rounded-lg px-3 font-medium">
              Close
            </button>
          </form>

          {matches.length === 0 ? (
            <p className="p-6 text-quiet">No currency matches “{query}”. Try a code such as USD.</p>
          ) : (
            <ul className="flex-1 overflow-y-auto overscroll-contain p-2">
              {matches.map((code) => (
                <li key={code}>
                  <button
                    type="button"
                    onClick={() => choose(code)}
                    aria-current={code === value || undefined}
                    className="flex min-h-11 w-full items-center gap-4 rounded-lg px-3 text-left -outline-offset-3 hover:bg-[#eef2ef] aria-[current]:bg-[#e2e9e5]"
                  >
                    <span className="w-20 shrink-0 truncate font-semibold">{code.toUpperCase()}</span>
                    <span className="truncate text-quiet">{names[code] || 'Name not listed'}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  )
}

export default CurrencyPicker
