# Currency Converter

A React app that converts an amount between more than 300 currencies, using rates that are updated every day.

**Live:** https://currency-converter-react-lime.vercel.app

## What it does

- Converts as you type, and shows the rate in both directions.
- Swaps the two currencies and carries the result over as the new amount.
- Finds a currency by name or code.
- Lists common amounts, and the same amount in other major currencies.
- Draws a banknote-style pattern for each currency from its code.

## When rates can't be loaded

The app tries the main address first, then the backup published by the same service. If both fail, it shows the last rates saved in the browser with their date. With nothing saved, it explains the problem and offers a retry. It never shows made-up rates.

## How it is built

React 19, Vite and Tailwind CSS 4. Rates come from the free [Currency API](https://github.com/fawazahmed0/exchange-api), which needs no key.

| Path | Purpose |
|---|---|
| `src/hooks/useCurrencyInfo.js` | Loads rates for one currency, with saved rates and retry |
| `src/hooks/useCurrencyNames.js` | Loads currency names for the picker |
| `src/lib/` | API addresses, number formatting, currency colours |
| `src/components/` | The two note panels, picker, pattern and rate tables |

The learning notes from the first version are in `readme.txt`.

## Run it

```bash
npm install
npm run dev
npm run lint
npm run build
```
