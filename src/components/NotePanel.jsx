import Rosette from './Rosette'
import CurrencyPicker from './CurrencyPicker'

// Long amounts step down in size, so they never run off the note.
function sizeFor(text) {
  if (text.length <= 8) return 'text-[clamp(3rem,7vw,6rem)]'
  if (text.length <= 12) return 'text-[clamp(2.4rem,5.2vw,4.6rem)]'
  if (text.length <= 17) return 'text-[clamp(1.8rem,3.7vw,3.3rem)]'
  return 'text-[clamp(1.3rem,2.6vw,2.3rem)]'
}

function NotePanel({ title, ink, code, names, onCodeChange, figure, children, className = '' }) {
  return (
    <section
      aria-label={title}
      style={{ backgroundColor: ink }}
      className={`note relative isolate flex min-w-0 flex-col gap-6 overflow-hidden px-5 text-white sm:px-10 lg:px-14 ${className}`}
    >
      <Rosette code={code} className="-right-[34%] top-1/2 -z-10 w-[88%] max-w-[46rem] -translate-y-1/2 opacity-30" />
      <h2 className="text-lg font-medium">{title}</h2>
      <CurrencyPicker label={title} value={code} names={names} onChange={onCodeChange} />
      <div className={`figure flex h-[clamp(4rem,9vw,8rem)] items-center font-semibold ${sizeFor(figure.text)}`}>{figure.node}</div>
      <div className="min-h-[5.5rem]">{children}</div>
    </section>
  )
}

export default NotePanel
