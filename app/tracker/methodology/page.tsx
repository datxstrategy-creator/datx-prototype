import type { Metadata } from "next";
import Link from "next/link";
import snapshot from "@/scripts/approved-snapshot.json";

const title = "DATX TQS Methodology | Digital Asset Treasury Company Tracker";
const description =
  "How DATX evaluates digital asset treasury companies using Treasury Quality Score categories, confidence ratings, and operating-business strength subcategories.";
const baseUrl = "https://www.datxstrategy.com";
const url = `${baseUrl}/tracker/methodology`;
const methodology = {
  categories: [
    { label: "Treasury Rationale", max: 10 },
    { label: "Capital Structure", max: 10 },
    { label: "Funding & Capital Markets", max: 10 },
    { label: "Operating Business Strength", max: 10 },
    { label: "Liquidity & Resilience", max: 20 },
    { label: "Governance & Risk Controls", max: 15 },
    { label: "Execution & Transparency", max: 15 },
    { label: "Shareholder Alignment", max: 10 },
  ],
  operatingBusinessSubcategories: [
    { label: "Profitability & Cash Generation", max: 3 },
    { label: "Strategic Fit", max: 3 },
    { label: "Business Diversification", max: 2 },
    { label: "Operating Track Record", max: 2 },
  ],
  disclaimer:
    "The DATX Treasury Quality Score™ evaluates the quality, resilience, governance, and long-term sustainability of a digital asset treasury strategy. It is not a prediction of share-price performance or investment advice.",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
  },
  openGraph: {
    title,
    description,
    url,
    siteName: "DATX",
    type: "article",
    images: [
      {
        url: `${baseUrl}/brand/datx-logo-white.png`,
        alt: "DATX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${baseUrl}/brand/datx-logo-white.png`],
  },
};

export default function TrackerMethodologyPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "DATX Tracker", item: `${baseUrl}/tracker` },
      { "@type": "ListItem", position: 2, name: "TQS Methodology", item: url },
    ],
  };

  return (
    <main className="min-h-screen bg-datx-black text-slate-100">
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <section className="border-b border-datx-line bg-[#050910]">
        <div className="container-frame py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link className="transition hover:text-white" href="/tracker">DATX Tracker</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-200">TQS Methodology</li>
            </ol>
          </nav>
          <p className="eyebrow">DATX TQS Methodology</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-light tracking-tight text-white sm:text-5xl">
            Treasury Quality Score™ methodology
          </h1>
          <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-400">
            TQS evaluates treasury strategy quality, resilience, governance,
            execution, capital structure, and long-term sustainability. It is not
            a share-price target, valuation opinion, trading signal, legal
            opinion, tax opinion, or investment recommendation.
          </p>
        </div>
      </section>

      <div className="container-frame space-y-8 py-8 sm:py-10">
        <section className="border border-datx-line bg-[#091522] p-5 shadow-panel">
          <h2 className="text-xl font-light text-white">Eight-category framework</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {methodology.categories.map((category) => (
              <div
                className="flex items-center justify-between border border-datx-line bg-[#07111d] px-4 py-3"
                key={category.label}
              >
                <span className="text-sm text-slate-300">{category.label}</span>
                <span className="font-mono text-sm text-datx-gold">
                  {category.max}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="border border-datx-line bg-[#091522] p-5 shadow-panel">
          <h2 className="text-xl font-light text-white">
            Operating Business Strength subcategories
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {methodology.operatingBusinessSubcategories.map((category) => (
              <div
                className="flex items-center justify-between border border-datx-line bg-[#07111d] px-4 py-3"
                key={category.label}
              >
                <span className="text-sm text-slate-300">{category.label}</span>
                <span className="font-mono text-sm text-datx-gold">
                  {category.max}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="border border-datx-line bg-[#091522] p-5">
            <h2 className="text-lg font-light text-white">Grade interpretation</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              85-100: A · 75-84: B+ · 65-74: B · 50-64: C · Below 50: D.
              Supplied company grades are preserved while DATX grade labels are
              still being calibrated.
            </p>
          </div>
          <div className="border border-datx-line bg-[#091522] p-5">
            <h2 className="text-lg font-light text-white">Confidence rating</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Confidence reflects data completeness, disclosure quality, recency,
              and the separation between observable facts and analyst judgment.
            </p>
          </div>
        </section>

        <section className="border-t border-datx-line pt-5 text-sm leading-7 text-slate-400">
          <p>{methodology.disclaimer}</p>
          <p className="mt-3 text-xs text-slate-500">
            Holdings reviewed on {snapshot.date}. Treasury NAV values the covered
            assets at the {snapshot.priceDate} CoinGecko-based snapshot at 13:59 UTC in US dollars
            (BTC $60,587, ETH $1,701.42, SOL $73.19 and XRP $0.950662).
            Holdings dates vary by issuer. The aggregate includes reported equivalents
            where disclosed for DigitalX and DeFi Development. Bitcoin Group and
            Worksport are excluded pending verification of token quantities. Tether
            appears separately as a private-company comparison. Market caps are
            dated per company, with local currencies converted at 1 December ECB
            reference rates. Basic mNAV divides USD equity market cap by the value of covered
            crypto holdings and excludes debt, cash and other assets. mNAV is
            unavailable when token quantities are pending or covered NAV is zero.
            Company reports retain their original TQS assessment dates. Holdings
            updates do not constitute a new TQS assessment.
          </p>
        </section>
      </div>
    </main>
  );
}
