import { useState } from 'react'
import NotePanel from './components/NotePanel'
import RateDetails from './components/RateDetails'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import useCurrencyNames from './hooks/useCurrencyNames'
import { inkPair } from './lib/currencies'
import { cleanAmount, formatDate, formatMoney, formatRate, toAmountText } from './lib/format'

const QUICK = ['1', '100', '1000', '10000']

function App() {
  const [amount, setAmount] = useState('100')
  const [from, setFrom] = useState('usd')
  const [to, setTo] = useState('pkr')
  const [refused, setRefused] = useState(false)

  const { status, rates, date, retry } = useCurrencyInfo(from)
  const names = useCurrencyNames(status === 'ready')

  const value = Number(amount || 0)
  const rate = rates?.[to]
  const converted = rate ? formatMoney(value * rate) : null
  const [fromInk, toInk] = inkPair(from, to)
  const FROM = from.toUpperCase()
  const TO = to.toUpperCase()

  const changeAmount = (text) => {
    const next = cleanAmount(text)
    setRefused(next === null)
    if (next !== null) setAmount(next)
  }
  const reverse = () => {
    setFrom(to)
    setTo(from)
  }
  // The result becomes the new amount, so swapping twice returns to where you started.
  const swap = () => {
    if (rate) setAmount(toAmountText(value * rate))
    reverse()
  }
  // Picking the currency on the other side means the person wants the pair reversed.
  const changeFrom = (code) => (code === to ? reverse() : setFrom(code))
  const changeTo = (code) => (code === from ? reverse() : setTo(code))

  let rateLine = `Loading today’s ${FROM} rates…`
  if (rate) rateLine = `1 ${FROM} = ${formatRate(rate)} ${TO}`
  else if (rates) rateLine = `No ${FROM} to ${TO} rate is published. Choose another currency.`
  else if (status === 'error') rateLine = 'Rates unavailable'

  return (
    <main>
      <h1 className="sr-only">Currency converter</h1>

      <div className="relative grid md:min-h-[min(76dvh,44rem)] md:grid-cols-2">
        <NotePanel
          title="You have"
          ink={fromInk}
          code={from}
          names={names}
          onCodeChange={changeFrom}
          className="pt-8 pb-14 md:justify-center md:py-14"
          figure={{
            text: amount,
            node: (
              <input
                type="text"
                inputMode="decimal"
                autoComplete="off"
                aria-label={`Amount in ${names[from] || FROM}`}
                aria-describedby="amount-help"
                aria-invalid={refused}
                placeholder="0"
                value={amount}
                onChange={(e) => changeAmount(e.target.value)}
                onBlur={() => setRefused(false)}
                className="w-full min-w-0 border-b-2 border-white/50 bg-transparent outline-none placeholder:text-white/50 focus:border-white"
              />
            ),
          }}
        >
          <div className="flex flex-wrap gap-2">
            {QUICK.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => changeAmount(n)}
                aria-pressed={amount === n}
                className="min-h-11 rounded-full border border-white/60 bg-black/10 px-4 text-white transition hover:bg-white/15 aria-pressed:bg-white aria-pressed:text-ink"
              >
                {Number(n).toLocaleString('en-US')}
              </button>
            ))}
          </div>
          <p id="amount-help" role="status" className="mt-3 min-h-6">
            {refused ? 'Use numbers only, with up to 15 digits and 8 decimals.' : ''}
          </p>
        </NotePanel>

        <NotePanel
          title="You get"
          ink={toInk}
          code={to}
          names={names}
          onCodeChange={changeTo}
          className="pt-14 pb-10 md:justify-center md:py-14"
          figure={{
            text: converted ?? '',
            node: converted ? (
              <output className="min-w-0 break-words">{converted}</output>
            ) : status === 'loading' ? (
              <span aria-hidden="true" className="block h-[0.8em] w-3/5 animate-pulse rounded-lg bg-white/25" />
            ) : (
              <span aria-hidden="true">–</span>
            ),
          }}
        >
          <p role="status" className="text-lg">
            {rateLine}
          </p>
          {rate && (
            <p className="text-white/85">
              1 {TO} = {formatRate(1 / rate)} {FROM}
            </p>
          )}
        </NotePanel>

        <div className="pointer-events-none absolute inset-0 grid grid-rows-[1fr_auto_1fr] place-items-center max-md:hidden">
          <span />
          <SwapButton onClick={swap} from={FROM} to={TO} />
        </div>
        <div className="row-start-2 -my-7 flex justify-center md:hidden">
          <SwapButton onClick={swap} from={FROM} to={TO} vertical />
        </div>
      </div>

      {(status === 'error' || status === 'saved') && (
        <div role="alert" className="border-b border-rule bg-[#fff3d6]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-10">
            <p className="max-w-2xl">
              {status === 'saved' ? (
                <>
                  <strong>You’re seeing saved rates.</strong> The latest ones couldn’t be loaded, so these are from {formatDate(date)}.
                </>
              ) : (
                <>
                  <strong>The exchange rates couldn’t be loaded.</strong> Check your internet connection, then try again. Your amount and currencies are kept.
                </>
              )}
            </p>
            <button type="button" onClick={retry} className="min-h-11 rounded-full bg-ink px-6 font-medium text-white">
              Try again
            </button>
          </div>
        </div>
      )}

      {rate > 0 && <RateDetails from={from} to={to} amount={value || 1} rates={rates} onPick={changeTo} />}

      <footer className="border-t border-rule py-8 text-quiet">
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          {date && <p>Rates dated {formatDate(date)}. They update once a day.</p>}
          <p>
            Data from the free{' '}
            <a href="https://github.com/fawazahmed0/exchange-api" className="underline underline-offset-4">
              Currency API
            </a>
            . Banks and card providers set their own rates, so check with yours before you pay.
          </p>
        </div>
      </footer>
    </main>
  )
}

function SwapButton({ onClick, from, to, vertical }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Swap ${from} and ${to}`}
      className="pointer-events-auto relative z-10 grid size-14 place-items-center rounded-full bg-white text-ink shadow-lg transition hover:scale-105 active:scale-95"
    >
      <svg viewBox="0 0 24 24" className={`size-6 ${vertical ? 'rotate-90' : ''}`} aria-hidden="true">
        <path d="M4 8h15l-4-4M20 16H5l4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

export default App
