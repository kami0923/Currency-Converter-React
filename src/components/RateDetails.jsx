import { COMMON } from '../lib/currencies'
import { formatMoney } from '../lib/format'

const AMOUNTS = [1, 10, 50, 100, 500, 1000, 5000]

function RateTable({ caption, head, rows }) {
  return (
    <table className="w-full border-collapse text-left tabular-nums">
      <caption className="pb-4 text-left text-2xl font-semibold tracking-tight">{caption}</caption>
      <thead>
        <tr className="border-b-2 border-ink text-sm">
          <th scope="col" className="py-2 pr-4 font-medium">{head[0]}</th>
          <th scope="col" className="py-2 text-right font-medium">{head[1]}</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  )
}

function RateDetails({ from, to, amount, rates, onPick }) {
  const FROM = from.toUpperCase()
  const TO = to.toUpperCase()
  const others = Object.keys(COMMON).filter((c) => c !== from && c !== to && rates[c]).slice(0, 7)

  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-5 py-14 sm:px-10 md:grid-cols-2 md:gap-16 lg:py-20">
      <RateTable
        caption={`Common amounts in ${TO}`}
        head={[FROM, TO]}
        rows={AMOUNTS.map((n) => (
          <tr key={n} className="border-b border-rule">
            <th scope="row" className="py-3 pr-4 font-normal">{n.toLocaleString('en-US')}</th>
            <td className="py-3 text-right font-semibold">{formatMoney(n * rates[to])}</td>
          </tr>
        ))}
      />
      <RateTable
        caption={`${amount.toLocaleString('en-US', { maximumFractionDigits: 8 })} ${FROM} elsewhere`}
        head={['Currency', 'Amount']}
        rows={others.map((code) => (
          <tr key={code} className="border-b border-rule">
            <th scope="row" className="font-normal">
              <button type="button" onClick={() => onPick(code)} className="min-h-12 text-left underline decoration-rule underline-offset-4 hover:decoration-ink">
                {COMMON[code]}
              </button>
            </th>
            <td className="text-right font-semibold">
              {formatMoney(amount * rates[code])} <span className="font-normal text-quiet">{code.toUpperCase()}</span>
            </td>
          </tr>
        ))}
      />
    </div>
  )
}

export default RateDetails
