import data from "@/scripts/corporate-holdings.json";

type HoldingRow = (typeof data.rows)[number];

function assetValue(row: HoldingRow) {
  return row.holdings.BTC * data.prices.BTC + (row.holdings.ETH ?? 0) * data.prices.ETH;
}

function usd(value: number) {
  if (value >= 1e12) return "$" + (value / 1e12).toFixed(2) + "T";
  if (value >= 1e9) return "$" + (value / 1e9).toFixed(2) + "B";
  return "$" + (value / 1e6).toFixed(2) + "M";
}

const units = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: 2 });

function Holdings({ row }: { row: HoldingRow }) {
  return (
    <>
      <span className="font-semibold text-white">{units(row.holdings.BTC)} BTC</span>
      {row.holdings.ETH ? <span className="block font-semibold text-white">+ {units(row.holdings.ETH)} ETH</span> : null}
      <span className="mt-1 block text-xs text-slate-400">As of {row.holdingsAsOf}</span>
    </>
  );
}

export function CorporateHoldings() {
  const rows = [...data.rows].sort((a, b) => assetValue(b) - assetValue(a));
  const total = rows.reduce((sum, row) => sum + assetValue(row), 0);
  const btc = rows.reduce((sum, row) => sum + row.holdings.BTC, 0);
  const eth = rows.reduce((sum, row) => sum + (row.holdings.ETH ?? 0), 0);
  const columns = ["Company", "Industry", "Ticker / Exchange", "Country", "Holdings", "Est. Asset Value ↓", "Market Cap", "Asset Value / Market Cap", "Source"];
  const percentage = (row: HoldingRow) => (100 * assetValue(row) / row.marketCapUsd).toFixed(2) + "%";

  return (
    <section id="corporate-holdings" className="container-frame scroll-mt-24 py-4 sm:py-6" aria-labelledby="corporate-holdings-title">
      <div className="border border-datx-line bg-[#07111d] shadow-panel">
        <div className="border-b border-datx-line p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="corporate-holdings-title" className="text-lg font-light text-white sm:text-xl">Corporate Digital Asset Holdings (CDAS)</h2>
            <p className="text-xs text-slate-400">{rows.length} companies · Holdings reviewed: {data.reviewDate}</p>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-300">Operating businesses that hold digital assets as corporate reserves or investments rather than as a core treasury strategy.</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
            <p><span className="font-mono font-semibold text-datx-accent">{usd(total)}</span> estimated tracked asset value</p>
            <p><span className="font-mono font-semibold text-white">{units(btc)} BTC + {units(eth)} ETH</span> disclosed holdings</p>
            <p>Valuation and market caps: {data.valuationDate}</p>
          </div>
        </div>
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[1060px] border-collapse text-left text-sm">
            <thead className="bg-[#0b1825] text-xs uppercase tracking-wide text-slate-400">
              <tr>{columns.map((column, index) => (
                <th key={column} scope="col" className={`border-b border-datx-line px-3 py-4 font-semibold ${index >= 5 && index <= 7 ? "text-right" : ""}`}>{column}</th>
              ))}</tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.slug} className="border-b border-datx-line text-slate-200">
                  <th scope="row" className="px-3 py-4 font-semibold text-white">{row.name}</th>
                  <td className="px-3 py-4">{row.industry}</td>
                  <td className="px-3 py-4"><span className="font-semibold text-white">{row.ticker}</span><span className="mt-1 block text-xs text-slate-500">{row.exchange}</span></td>
                  <td className="px-3 py-4">{row.country}</td>
                  <td className="px-3 py-4"><Holdings row={row} /></td>
                  <td className="whitespace-nowrap px-3 py-4 text-right font-mono font-semibold text-white">{usd(assetValue(row))}</td>
                  <td className="whitespace-nowrap px-3 py-4 text-right font-mono"><a className="text-slate-200 underline-offset-4 hover:underline" href={row.marketCapSource}>{usd(row.marketCapUsd)}</a><span className="mt-1 block text-xs text-slate-500">{data.marketCapDate}</span></td>
                  <td className="px-3 py-4 text-right font-mono font-semibold text-white">{percentage(row)}</td>
                  <td className="px-3 py-4"><a href={row.source.url} className="text-datx-accent hover:underline">{row.source.label}</a><span className="mt-1 block text-xs text-slate-400">{row.source.date}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="divide-y divide-datx-line lg:hidden">
          {rows.map((row) => (
            <article key={row.slug} className="p-4 text-sm text-slate-300">
              <div className="flex items-start justify-between gap-3">
                <div><h3 className="font-semibold text-white">{row.name}</h3><p className="mt-1 text-xs text-slate-400">{row.ticker} · {row.exchange} · {row.country}</p><p className="mt-1 text-xs">{row.industry}</p></div>
                <div className="text-right"><Holdings row={row} /></div>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3">
                <div><dt className="text-xs text-slate-400">Estimated asset value</dt><dd className="font-mono font-semibold text-white">{usd(assetValue(row))}</dd></div>
                <div><dt className="text-xs text-slate-400">Asset value / market cap</dt><dd className="font-mono font-semibold text-white">{percentage(row)}</dd></div>
                <div><dt className="text-xs text-slate-400">Market cap · {data.marketCapDate}</dt><dd className="font-mono text-white"><a href={row.marketCapSource}>{usd(row.marketCapUsd)}</a></dd></div>
                <div><dt className="text-xs text-slate-400">Source · {row.source.date}</dt><dd><a href={row.source.url} className="text-datx-accent">{row.source.label}</a></dd></div>
              </dl>
            </article>
          ))}
        </div>
        <div className="border-t border-datx-line p-4 text-xs leading-5 text-slate-400 sm:p-5">
          <p>Estimated gross value of disclosed direct BTC and ETH holdings, using the <a className="text-datx-accent hover:underline" href={data.priceSource}>{data.valuationDate} CoinGecko-based price snapshot ({data.valuationTime})</a>: BTC {data.prices.BTC.toLocaleString("en-US", { style: "currency", currency: "USD" })}, ETH {data.prices.ETH.toLocaleString("en-US", { style: "currency", currency: "USD" })}. Market caps reflect the US close on {data.marketCapDate}; holdings dates are shown separately. Estimates are not total company NAV.</p>
          <p className="mt-2">Customer assets, borrowed assets, operating inventory, stablecoins, ETF exposure and unspecified token holdings are excluded. CDAS is separate from the main tracker aggregate and does not assign TQS or mNAV.</p>
          <details className="mt-3">
            <summary className="cursor-pointer text-datx-accent">Holdings qualifications</summary>
            <ul className="mt-2 space-y-2">{rows.map((row) => <li key={row.slug}><span className="font-semibold text-slate-200">{row.name}:</span> {row.note} <a href={row.source.url} className="text-datx-accent hover:underline">Filing</a></li>)}</ul>
          </details>
        </div>
      </div>
    </section>
  );
}
