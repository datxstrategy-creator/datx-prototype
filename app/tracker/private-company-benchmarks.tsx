import data from "@/scripts/private-company-benchmarks.json";

type Row = (typeof data.rows)[number];

function usd(value: number) {
  return value >= 1e9 ? "$" + (value / 1e9).toFixed(2) + "B" : "$" + (value / 1e6).toFixed(2) + "M";
}

function estimatedValue(row: Row) {
  return row.historical ? "—" : usd(row.btc * data.btcPriceUsd);
}

function Sources({ row }: { row: Row }) {
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1">
      {row.sources.map((source) => <a key={source.url} className="text-datx-accent hover:underline" href={source.url}>{source.label}</a>)}
    </div>
  );
}

export function PrivateCompanyBenchmarks() {
  const valuedRows = data.rows.filter((row) => !row.historical);
  const btc = valuedRows.reduce((sum, row) => sum + row.btc, 0);
  const total = btc * data.btcPriceUsd;
  return (
    <section id="private-company-benchmarks" className="container-frame scroll-mt-24 py-4 sm:py-6" aria-labelledby="private-company-benchmarks-title">
      <div id="tether" className="scroll-mt-24 border border-datx-line bg-[#07111d] shadow-panel">
        <div className="border-b border-datx-line p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="private-company-benchmarks-title" className="text-lg font-light text-white sm:text-xl">Private-Company Benchmarks</h2>
            <p className="text-xs text-slate-400">{data.rows.length} companies · Disclosures reviewed: {data.reviewDate}</p>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-300">Selected privately held companies with disclosed digital asset reserves or historical treasury positions.</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
            <p><span className="font-mono font-semibold text-datx-accent">≈ {usd(total)}</span> estimated tracked asset value</p>
            <p><span className="font-mono font-semibold text-white">≈ {btc.toLocaleString("en-US", { maximumFractionDigits: 2 })} BTC</span> disclosed holdings</p>
            <p>Valuation: {data.priceDate}</p>
          </div>
          <p className="mt-2 text-xs text-slate-400">Includes Tether’s mixed reserve estimate; excludes historical-only holdings. Based on {valuedRows.length} companies.</p>
        </div>
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[1000px] border-collapse text-left text-sm">
            <thead className="bg-[#0b1825] text-xs uppercase tracking-wide text-slate-400">
              <tr>{["Company", "Industry", "Disclosed Holdings", "Disclosure Status", "Est. BTC Value", "Sources"].map((label, index) => (
                <th key={label} scope="col" className={`border-b border-datx-line px-3 py-4 font-semibold ${index === 4 ? "text-right" : ""}`}>{label}</th>
              ))}</tr>
            </thead>
            <tbody>
              {data.rows.map((row) => (
                <tr key={row.slug} className="border-b border-datx-line text-slate-200">
                  <th scope="row" className="px-3 py-4 font-semibold text-white">{row.name}</th>
                  <td className="px-3 py-4">{row.industry}</td>
                  <td className="px-3 py-4"><span className="font-semibold text-white">{row.display}</span><span className="mt-1 block text-xs text-slate-400">{row.asOf}</span></td>
                  <td className="px-3 py-4 text-xs text-slate-300">{row.status}</td>
                  <td className="whitespace-nowrap px-3 py-4 text-right font-mono font-semibold text-white">{estimatedValue(row)}</td>
                  <td className="px-3 py-4 text-xs"><Sources row={row} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="divide-y divide-datx-line lg:hidden">
          {data.rows.map((row) => (
            <article key={row.slug} className="p-4 text-sm text-slate-300">
              <div className="flex items-start justify-between gap-3">
                <div><h3 className="font-semibold text-white">{row.name}</h3><p className="mt-1 text-xs text-slate-400">{row.industry}</p></div>
                <div className="text-right"><p className="font-semibold text-white">{row.display}</p><p className="mt-1 text-xs text-slate-400">{row.asOf}</p></div>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-3">
                <div><dt className="text-xs text-slate-400">Estimated BTC value</dt><dd className="font-mono font-semibold text-white">{estimatedValue(row)}</dd></div>
                <div><dt className="text-xs text-slate-400">Disclosure status</dt><dd>{row.status}</dd></div>
              </dl>
              <div className="mt-3 text-xs"><Sources row={row} /></div>
            </article>
          ))}
        </div>
        <div className="border-t border-datx-line p-4 text-xs leading-5 text-slate-400 sm:p-5">
          <p>Illustrative BTC values use the <a className="text-datx-accent hover:underline" href={data.priceSource}>{data.priceDate} price snapshot</a> ({data.btcPriceUsd.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}/BTC) applied to last disclosed quantities; they do not confirm current holdings. No current valuation is assigned to the historical Stone Ridge position. The aggregate is an indicative gross value of non-historical disclosed balances, including Tether’s reserve-backed BTC; it is not a combined corporate treasury NAV, unencumbered asset balance, or same-date holdings measure. These benchmarks are excluded from public-company aggregates, mNAV and TQS.</p>
          <details className="mt-3" id="private-holdings-qualifications">
            <summary className="cursor-pointer text-datx-accent">Holdings qualifications</summary>
            <ul className="mt-2 space-y-2">{data.rows.map((row) => <li key={row.slug}><span className="font-semibold text-slate-200">{row.name}:</span> {row.note}</li>)}</ul>
          </details>
        </div>
      </div>
    </section>
  );
}
