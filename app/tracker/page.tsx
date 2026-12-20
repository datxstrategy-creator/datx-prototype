import type { Metadata } from "next";
import snapshot from "@/scripts/approved-snapshot.json";
import { CorporateHoldings } from "./corporate-holdings";
import { PrivateCompanyBenchmarks } from "./private-company-benchmarks";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import {
  DatTrackerPrototype,
  type CompanyRecord,
  type ScoreCategory,
} from "../dat-tracker-prototype/tracker-client";

const title = "Digital Asset Treasury Company Tracker | DATX";
const description =
  "Independent research, Treasury Quality Scores (TQS), and market intelligence for public digital asset treasury companies.";
const baseUrl = "https://www.datxstrategy.com";
const url = `${baseUrl}/tracker`;
const publishedReports = [
  { name: "Strategy", slug: "strategy" },
  { name: "BitMine", slug: "bitmine-immersion" },
  { name: "Strive", slug: "strive" },
  { name: "Sharplink", slug: "sharplink-gaming" },
  { name: "Evernorth", slug: "evernorth" },
  { name: "DigitalX", slug: "digitalx" },
  { name: "Metaplanet", slug: "metaplanet" },
  { name: "gumi Inc.", slug: "gumi" },
];

const tqsFramework = [
  ["Treasury Rationale", 10],
  ["Capital Structure", 10],
  ["Funding & Capital Markets", 10],
  ["Operating Business Strength", 10],
  ["Liquidity & Resilience", 20],
  ["Governance & Risk Controls", 15],
  ["Execution & Transparency", 15],
  ["Shareholder Alignment", 10],
] as const;

function categories(scores: number[]): ScoreCategory[] {
  return tqsFramework.map(([label, max], index) => ({
    label,
    score: scores[index],
    max,
  }));
}

const companies: CompanyRecord[] = [
  {
    slug: "strategy",
    name: "Strategy",
    ticker: "MSTR",
    exchange: "NASDAQ",
    country: "United States",
    asset: "Bitcoin",
    assetLabel: "BTC",
    holdingsAsOf: "29 Nov 2026",
    holdingInputs: {"BTC": 852500},
    dataNote: "Issuer-reported treasury balance.",
    holdings: "852,500 BTC",
    treasuryNav: "$51.65B",
    treasuryNavValue: 51.6504175,
    marketCap: "$36.24B",
    marketCapValue: 36.24,
    mnav: "0.70x",
    marketCapAsOf: "1 Dec 2026",
    marketCapSource: "https://stockanalysis.com/stocks/mstr/market-cap/",
    model: "Levered Bitcoin treasury platform",
    sources: [
      {
        label: "Strategy Form 8-K",
        url: "https://www.sec.gov/Archives/edgar/data/1050446/000119312526480940/mstr-20261130.htm",
        date: "30 Nov 2026",
      },
    ],
    rating: {
      status: "rated",
      score: 84,
      grade: "A",
      confidence: 5,
      lastReviewed: "18 Aug 2026",
      categories: categories([10, 8, 10, 6, 16, 12, 14, 8]),
      analystSummary:
        "Strategy remains the benchmark for capital-market innovation and large-scale Bitcoin treasury execution. Its exceptional access to funding and clear treasury rationale are offset by single-asset concentration, capital-stack complexity, recurring senior claims, and key-person dependence.",
      treasuryModel: "Capital markets-led Bitcoin accumulation",
      strengths: [
        "Clear treasury rationale with long operating history as a public Bitcoin holder.",
        "Deep capital-market access and multiple funding channels.",
        "High transparency around holdings and treasury execution.",
      ],
      risks: [
        "Single-asset concentration and high sensitivity to Bitcoin drawdowns.",
        "Complex capital stack with recurring senior claims.",
        "Key-person and narrative dependence remain material.",
      ],
      improvements: [
        "Reduce capital-stack complexity over time.",
        "Broaden governance disclosure around treasury stress scenarios.",
      ],
    },
  },
  {
    slug: "digitalx",
    name: "DigitalX",
    ticker: "DCC",
    exchange: "ASX",
    country: "Australia",
    asset: "Bitcoin",
    assetLabel: "BTC",
    holdingsAsOf: "30 Sep 2026",
    holdingInputs: {"BTC": 221.8},
    dataNote: "Includes 30 BTC held directly and approximately 191.8 BTC of exposure through DigitalX Bitcoin Fund units. The report gives no current SOL quantity.",
    holdings: "≈ 221.8 BTC including fund exposure",
    treasuryNav: "≈ $13.4M",
    treasuryNavValue: 0.013438197,
    marketCap: "≈ $22.75M",
    marketCapValue: 0.02274957,
    mnav: "1.69x",
    marketCapAsOf: "1 Dec 2026",
    marketCapSource: "https://www.afr.com/company/asx/dcc",
    model: "Operating company with digital asset treasury",
    sources: [
      {
        label: "DigitalX September quarterly report",
        url: "https://financialfilings.com/filings/digitalx-limited/interim-quarterly-report/2026/74893960/",
        date: "29 Oct 2026",
      },
    ],
    rating: {
      status: "rated",
      score: 82,
      grade: "A-",
      confidence: 4,
      lastReviewed: "18 Aug 2026",
      categories: categories([9, 8, 8, 9, 16, 12, 12, 8]),
      operatingBusinessSubcategories: [
        { label: "Profitability & Cash Generation", score: 2, max: 3 },
        { label: "Strategic Fit", score: 3, max: 3 },
        { label: "Business Diversification", score: 2, max: 2 },
        { label: "Operating Track Record", score: 2, max: 2 },
      ],
      analystSummary:
        "DigitalX combines an established digital-asset operating business with conservative capital management and strong strategic fit. Its smaller treasury limits scale, but diversified operations and multi-cycle experience improve resilience relative to more leveraged treasury vehicles.",
      treasuryModel: "Digital asset operating company with treasury allocation",
      strengths: [
        "Strong strategic fit between operations and treasury assets.",
        "Conservative capital posture relative to more leveraged vehicles.",
        "Multi-cycle operating experience in digital assets.",
      ],
      risks: [
        "Smaller treasury scale limits market visibility.",
        "Liquidity and analyst coverage remain more limited than mega-cap peers.",
      ],
      improvements: [
        "Expand treasury reporting granularity.",
        "Demonstrate repeatable operating cash generation across cycles.",
      ],
    },
  },
  {
    slug: "metaplanet",
    name: "Metaplanet",
    ticker: "3350",
    exchange: "Tokyo",
    country: "Japan",
    asset: "Bitcoin",
    assetLabel: "BTC",
    holdingsAsOf: "30 Sep 2026",
    holdingInputs: {"BTC": 44000},
    dataNote: "The company tracker still shows 44,000 BTC as current.",
    holdings: "44,000 BTC",
    treasuryNav: "$2.67B",
    treasuryNavValue: 2.665828,
    marketCap: "≈ $1.37B",
    marketCapValue: 1.371928835,
    mnav: "0.51x",
    marketCapAsOf: "1 Dec 2026",
    marketCapSource: "https://stockanalysis.com/quote/tyo/3350/market-cap/",
    model: "Asia-focused Bitcoin treasury company",
    sources: [
      {
        label: "Metaplanet Bitcoin Strategy Tracker",
        url: "https://analytics.metaplanet.jp/?tab=shares",
        date: "5 Oct 2026",
      },
    ],
    rating: {
      status: "rated",
      score: 79,
      grade: "B+",
      confidence: 5,
      lastReviewed: "18 Aug 2026",
      categories: categories([10, 9, 10, 4, 14, 11, 13, 8]),
      operatingBusinessSubcategories: [
        { label: "Profitability & Cash Generation", score: 1, max: 3 },
        { label: "Strategic Fit", score: 1, max: 3 },
        { label: "Business Diversification", score: 1, max: 2 },
        { label: "Operating Track Record", score: 1, max: 2 },
      ],
      analystSummary:
        "Metaplanet has rapidly established itself as Asia’s leading Bitcoin Treasury Company through exceptional capital-market execution, innovative financing, and one of the clearest treasury philosophies in the sector.",
      treasuryModel: "Bitcoin Treasury",
      strengths: [
        "BTC Yield KPI.",
        "Active capital-market execution.",
        "Equity-financing innovation.",
        "Strong investor communication.",
      ],
      risks: [
        "Liquidity remains heavily tied to Bitcoin market conditions.",
        "Continued capital-market access remains important.",
        "The legacy operating business contributes relatively little compared with the Bitcoin treasury.",
      ],
      improvements: [
        "More detailed treasury-risk metrics.",
        "Explicit leverage targets.",
        "Published concentration limits.",
        "Formal treasury-governance framework.",
      ],
    },
  },
  {
    slug: "gumi",
    name: "gumi Inc.",
    ticker: "3903",
    exchange: "Tokyo",
    country: "Japan",
    asset: "Multi-Asset",
    assetLabel: "BTC / XRP",
    holdingsAsOf: "31 Jul 2026",
    holdingInputs: {"BTC": 112, "XRP": 1979448},
    dataNote: "NAV and mNAV cover the BTC and XRP shown here. The issuer also discloses other crypto assets and a separate shareholder BTC/XRP benefit.",
    holdings: "112 BTC + 1,979,448 XRP",
    treasuryNav: "$8.7M",
    treasuryNavValue: 0.00866753,
    marketCap: "≈ $43.49M",
    marketCapValue: 0.043491639,
    mnav: "5.02x",
    marketCapAsOf: "1 Dec 2026",
    marketCapSource: "https://www.rakuten-sec.co.jp/smartphone/market/info/pagecontent?pid=305&ric=3903.T",
    model: "Blockchain operating company with BTC and XRP exposure",
    sources: [
      {
        label: "gumi consolidated results and crypto holdings table",
        url: "https://financialfilings.com/filings/gumi-inc/earnings-release/2026/59758349/",
        date: "11 Sep 2026",
      },
    ],
    rating: {
      status: "rated",
      score: 76,
      grade: "B+",
      confidence: 4,
      lastReviewed: "18 Aug 2026",
      categories: categories([8, 8, 7, 9, 13, 11, 12, 8]),
      operatingBusinessSubcategories: [
        { label: "Profitability & Cash Generation", score: 2, max: 3 },
        { label: "Strategic Fit", score: 3, max: 3 },
        { label: "Business Diversification", score: 2, max: 2 },
        { label: "Operating Track Record", score: 2, max: 2 },
      ],
      analystSummary:
        "gumi presents one of Japan’s most strategically coherent digital asset treasury models by integrating XRP into an established blockchain and gaming ecosystem rather than treating it as a standalone speculative reserve asset.",
      treasuryModel: "XRP Treasury",
      strengths: [
        "Strategic partnership with SBI.",
        "Public treasury disclosures.",
        "Active treasury oversight.",
        "Innovative covered-call strategy.",
      ],
      risks: [
        "Treasury execution remains in its early stages.",
        "The company remains exposed to digital-asset volatility, particularly through XRP.",
        "Long-term effectiveness has yet to be demonstrated across a full market cycle.",
      ],
      improvements: [
        "Formal treasury-allocation policies.",
        "Concentration limits.",
        "Published treasury-risk metrics.",
        "Treasury-specific KPIs.",
      ],
    },
  },
  {
    slug: "bitmine-immersion",
    name: "BitMine Immersion Technologies",
    ticker: "BMNR",
    exchange: "NYSE",
    country: "United States",
    asset: "Multi-Asset",
    assetLabel: "ETH / BTC",
    holdingsAsOf: "6 Dec 2026",
    holdingInputs: {"ETH": 6101827, "BTC": 216},
    dataNote: "Issuer-reported treasury balance. NAV uses the tracker’s common crypto prices and covers ETH and BTC.",
    holdings: "6,101,827 ETH + 216 BTC",
    treasuryNav: "$10.39B",
    treasuryNavValue: 10.394857286,
    marketCap: "$8.95B",
    marketCapValue: 8.95,
    mnav: "0.86x",
    marketCapAsOf: "1 Dec 2026",
    marketCapSource: "https://stockanalysis.com/stocks/bmnr/market-cap/",
    model: "Ethereum treasury and staking infrastructure",
    rating: {
      status: "rated",
      score: 74,
      grade: "B",
      confidence: 4,
      lastReviewed: "8 December 2026",
      analystSummary: "BitMine has built a large Ethereum treasury and put most of it to work through staking. Its ETH concentration, limited cash generation and unresolved financial reporting control weaknesses constrain the rating.",
      treasuryModel: "Ethereum treasury and staking infrastructure",
      strengths: ["Clear Ethereum treasury strategy and regular holdings disclosures.", "Large staking operation with an institutional services platform.", "Demonstrated access to common and preferred equity financing."],
      risks: ["ETH price declines can reduce treasury value and dollar-denominated staking income at the same time.", "Validator exits can take time, and staking exposes the company to slashing and operational risks.", "Cumulative preferred dividends, common equity dilution and unresolved financial reporting control weaknesses."],
      improvements: ["Demonstrate remediation of the financial reporting control weaknesses.", "Publish liquidity stress tests covering validator exits, operating outflows and preferred dividends.", "Report fully diluted ETH per share after senior claims and reconcile any changes to issuance and staking."],
      categories: categories([9, 8, 8, 6, 14, 9, 13, 7]),
    },
    sources: [
      {
        label: "BitMine December 7 treasury update (SEC exhibit)",
        url: "https://www.sec.gov/Archives/edgar/data/1829311/000149315226055522/ex99-1.htm",
        date: "7 Dec 2026",
      },
      {
        label: "BitMine fiscal 2026 Form 10-K",
        url: "https://www.sec.gov/Archives/edgar/data/1829311/000162828026072846/bmnr-20260831.htm",
        date: "Fiscal year ended 31 Aug 2026",
      },
    ],
  },
  {
    slug: "sharplink-gaming",
    name: "Sharplink, Inc.",
    ticker: "SBET",
    exchange: "NASDAQ",
    country: "United States",
    asset: "Ethereum",
    assetLabel: "ETH",
    holdingsAsOf: "2 Nov 2026",
    holdingInputs: {"ETH": 895117},
    dataNote: "Uses the issuer’s November 2 ETH-equivalent balance, including staking tokens and fund exposure.",
    holdings: "≈ 895,117 ETH",
    treasuryNav: "≈ $1.52B",
    treasuryNavValue: 1.522969966,
    marketCap: "$1.08B",
    marketCapValue: 1.08,
    mnav: "0.71x",
    marketCapAsOf: "1 Dec 2026",
    marketCapSource: "https://stockanalysis.com/stocks/sbet/market-cap/",
    model: "Ethereum treasury vehicle",
    rating: {
      "status": "rated",
      "score": 77,
      "grade": "B+",
      "confidence": 4,
      "lastReviewed": "15 December 2026",
      "analystSummary": "Sharplink earns 77/100 for a clear Ethereum mandate, low reported liabilities, and demonstrated staking execution. Its main weaknesses are concentration in ETH and the time and restrictions involved in redeeming deployed assets.",
      "treasuryModel": "Ethereum treasury with native and liquid staking",
      "strengths": [
        "Clear ETH treasury mandate and per-share growth objective.",
        "Low reported liabilities with no preferred shares outstanding at quarter-end.",
        "Breakdown of native ETH, staking tokens and fund exposure."
      ],
      "risks": [
        "Liquidity depends on withdrawal queues, contract terms and protocol conditions.",
        "Staking drives most revenue and cash declined between June and September.",
        "Common issuance, warrants and related-party deployments require ongoing oversight."
      ],
      "improvements": [
        "Publish a regular reconciliation of immediately available, staked, restricted and fund-held ETH exposure.",
        "Report same-date fully diluted ETH per share and show the effects of issuance and repurchases.",
        "Disclose how much staking revenue converts to cash after costs."
      ],
      categories: categories([9, 9, 7, 6, 15, 11, 12, 8]),
    },
    sources: [
      {
        label: "Sharplink third-quarter results",
        url: "https://www.globenewswire.com/de/news-release/2026/11/09/3398374/0/en/sharplink-reports-third-quarter-2026-financial-and-operating-results.html",
        date: "9 Nov 2026",
      },
    ],
  },
  {
    slug: "sol-strategies",
    name: "Sol Strategies",
    ticker: "STKE",
    exchange: "NASDAQ",
    country: "Canada",
    asset: "Solana",
    assetLabel: "SOL",
    holdingsAsOf: "30 Sep 2026",
    holdingInputs: {"SOL": 465000},
    dataNote: "Preliminary issuer-reported treasury balance. Excludes SOL delegated by third parties.",
    holdings: "≈ 465,000 SOL",
    treasuryNav: "≈ $34.0M",
    treasuryNavValue: 0.03403335,
    marketCap: "$35.51M",
    marketCapValue: 0.03551,
    mnav: "1.04x",
    marketCapAsOf: "30 Nov 2026",
    marketCapSource: "https://stockanalysis.com/stocks/stke/market-cap/",
    model: "Solana treasury and validator exposure",
    rating: { status: "pending" },
    sources: [
      {
        label: "SOL Strategies preliminary fiscal fourth-quarter results",
        url: "https://www.sec.gov/Archives/edgar/data/1846839/000106299326005858/exhibit99-1.htm",
        date: "10 Nov 2026",
      },
    ],
  },
  {
    slug: "defi-development",
    name: "DeFi Development Corp.",
    ticker: "DFDV",
    exchange: "NASDAQ",
    country: "United States",
    asset: "Solana",
    assetLabel: "SOL",
    holdingsAsOf: "30 Nov 2026",
    holdingInputs: {"SOL": 2628799},
    dataNote: "Gross SOL and SOL equivalents reported on 30 November. SOL-denominated borrowings are outside this measure.",
    holdings: "≈ 2,628,799 SOL and equivalents",
    treasuryNav: "≈ $192.4M",
    treasuryNavValue: 0.192401799,
    marketCap: "$92.12M",
    marketCapValue: 0.09212,
    mnav: "0.48x",
    marketCapAsOf: "30 Nov 2026",
    marketCapSource: "https://stockanalysis.com/stocks/dfdv/market-cap/",
    model: "Solana accumulation and ecosystem exposure",
    rating: { status: "pending" },
    sources: [
      {
        label: "DeFi Development Form 8-K exhibit",
        url: "https://www.sec.gov/Archives/edgar/data/1805526/000180552626000186/dfdv-exx991_113026.htm",
        date: "30 Nov 2026",
      },
    ],
  },
  {
    slug: "bitcoin-group",
    name: "Bitcoin Group SE",
    ticker: "ADE",
    exchange: "Xetra",
    country: "Germany",
    asset: "Bitcoin",
    assetLabel: "BTC",
    holdingsAsOf: "30 Jun 2026",
    holdingInputs: {},
    dataNote: "The issuer reported €199.24 million in proprietary crypto fair value, including €183.70 million in BTC and €14.48 million in ETH. Token quantities remain pending verification.",
    holdings: "Pending verification",
    treasuryNav: "Pending verification",
    treasuryNavValue: 0.0,
    marketCap: "≈ $109.18M",
    marketCapValue: 0.10917907,
    mnav: "-",
    marketCapAsOf: "1 Dec 2026",
    marketCapSource: "https://ph.investing.com/equities/bitcoin-group-se-historical-data",
    model: "Operating company with Bitcoin balance sheet",
    rating: { status: "pending" },
    sources: [
      {
        label: "Bitcoin Group SE half-year report, page 40",
        url: "https://bitcoingroup.com/_assets/images/PDF/FB_2026/BitcoinGroup_HJB2026_EN.pdf#page=40",
        date: "29 Sep 2026",
      },
    ],
  },
  {
    slug: "strive",
    name: "Strive, Inc.",
    ticker: "ASST",
    exchange: "NASDAQ",
    country: "United States",
    asset: "Bitcoin",
    assetLabel: "BTC",
    holdingsAsOf: "7 Dec 2026",
    holdingInputs: {"BTC": 44210.2},
    dataNote: "Issuer-reported BTC balance after December 7 settlement. Treasury NAV covers BTC and excludes cash and the STRC preferred holding.",
    holdings: "44,210.2 BTC",
    treasuryNav: "$2.68B",
    treasuryNavValue: 2.678563387,
    marketCap: "$1.89B",
    marketCapValue: 1.89,
    mnav: "0.71x",
    marketCapAsOf: "30 Nov 2026",
    marketCapSource: "https://stockanalysis.com/stocks/asst/market-cap/",
    model: "Bitcoin treasury platform",
    rating: {
      status: "rated",
      score: 74,
      grade: "B",
      confidence: 4,
      lastReviewed: "8 December 2026",
      analystSummary: "Strive has a clear Bitcoin accumulation strategy and has raised substantial capital through preferred equity. High cash dividend costs, negative operating cash flow and a concentrated balance sheet limit the protection available to common shareholders.",
      treasuryModel: "Bitcoin treasury financed through common and preferred equity",
      strengths: ["Clear BTC accumulation strategy with per-share metrics.", "Demonstrated access to common and preferred equity markets.", "Regular disclosure of BTC, cash, STRC and shares outstanding."],
      risks: ["High preferred dividends and senior claims reduce common-equity flexibility.", "BTC drawdowns and STRC price declines can reduce balance-sheet value together.", "Negative operating cash flow and reliance on capital markets for expansion."],
      improvements: ["Publish a liquidity stress test that reconciles unrestricted cash, dividends and operating outflows.", "Report net BTC value per fully diluted share after senior claims alongside gross BTC per share.", "Show the pro forma effect of major financings and purchases on liquidity and common-equity value."],
      categories: categories([9, 6, 9, 5, 14, 11, 13, 7]),
    },
    sources: [
      {
        label: "Strive Form 8-K/A: settled BTC purchase",
        url: "https://www.sec.gov/Archives/edgar/data/1920406/000162828026077662/asst-20261207.htm",
        date: "7 Dec 2026",
      },
      {
        label: "Strive Form 8-K: cash, STRC and outstanding shares",
        url: "https://www.sec.gov/Archives/edgar/data/1920406/000162828026077537/asst-20261207.htm",
        date: "7 Dec 2026",
      },
    ],
  },
  {
    slug: "u-turn",
    name: "Upexi",
    ticker: "UPXI",
    exchange: "NASDAQ",
    country: "United States",
    asset: "Solana",
    assetLabel: "SOL",
    holdingsAsOf: "10 Nov 2026",
    holdingInputs: {"SOL": 2360265},
    dataNote: "The annual report’s crypto asset rollforward states the fiscal year-end balance.",
    holdings: "≈ 2,360,265 SOL",
    treasuryNav: "≈ $172.7M",
    treasuryNavValue: 0.172747795,
    marketCap: "$38.01M",
    marketCapValue: 0.03801,
    mnav: "0.22x",
    marketCapAsOf: "30 Nov 2026",
    marketCapSource: "https://stockanalysis.com/stocks/upxi/market-cap/",
    model: "Solana treasury strategy",
    rating: { status: "pending" },
    sources: [
      {
        label: "Upexi quarterly results",
        url: "https://www.sec.gov/Archives/edgar/data/1775194/000147793226006882/upxi_ex991.htm",
        date: "10 Nov 2026",
      },
    ],
  },
  {
    slug: "worksport",
    name: "Worksport",
    ticker: "WKSP",
    exchange: "NASDAQ",
    country: "United States",
    asset: "Multi-Asset",
    assetLabel: "BTC / XRP",
    holdingsAsOf: "30 Sep 2026",
    holdingInputs: {},
    dataNote: "Current BTC and XRP units remain pending verification.",
    holdings: "Pending verification",
    treasuryNav: "Pending verification",
    treasuryNavValue: 0.0,
    marketCap: "$6.18M",
    marketCapValue: 0.00618,
    mnav: "-",
    marketCapAsOf: "1 Dec 2026",
    marketCapSource: "https://stockanalysis.com/stocks/wksp/market-cap/",
    model: "Operating company with dual-asset reserve",
    rating: { status: "pending" },
    sources: [
      {
        label: "Worksport Form 10-Q",
        url: "https://www.sec.gov/Archives/edgar/data/1096275/000143774926036143/wksp20260930_10q.htm",
        date: "10 Nov 2026",
      },
    ],
  },
  {
    slug: "hyperscale-data",
    name: "Hyperscale Data",
    ticker: "GPUS",
    exchange: "NYSE American",
    country: "United States",
    asset: "Bitcoin",
    assetLabel: "BTC",
    holdingsAsOf: "6 Nov 2026",
    holdingInputs: {"BTC": 0},
    dataNote: "The company sold all of its BTC on 6 November 2026. The latest reported position is zero and mNAV is unavailable.",
    holdings: "0 BTC · Treasury exited",
    treasuryNav: "$0",
    treasuryNavValue: 0.0,
    marketCap: "$34.84M",
    marketCapValue: 0.03484,
    mnav: "-",
    marketCapAsOf: "30 Nov 2026",
    marketCapSource: "https://stockanalysis.com/stocks/gpus/market-cap/",
    model: "AI infrastructure company; former Bitcoin treasury",
    rating: { status: "pending" },
    sources: [
      {
        label: "Hyperscale Data Form 10-Q, subsequent events",
        url: "https://www.sec.gov/Archives/edgar/data/896493/000121465926014565/hd111226110q.htm",
        date: "19 Nov 2026",
      },
    ],
  },
  {
    slug: "evernorth",
    name: "Evernorth Holdings",
    ticker: "XRPN",
    exchange: "NASDAQ",
    country: "United States",
    asset: "XRP",
    assetLabel: "XRP",
    holdingsAsOf: "9 Oct 2026",
    holdingInputs: {"XRP": 473000000},
    dataNote: "Issuer-confirmed closing balance. Nasdaq trading began on 12 October 2026.",
    holdings: "≈ 473,000,000 XRP",
    treasuryNav: "≈ $449.7M",
    treasuryNavValue: 0.449663126,
    marketCap: "$484.76M",
    marketCapValue: 0.48476,
    mnav: "1.08x",
    marketCapAsOf: "1 Dec 2026",
    marketCapSource: "https://stockanalysis.com/stocks/xrpn/market-cap/",
    model: "XRP treasury and institutional deployment",
    rating: {
      "status": "rated",
      "score": 66,
      "grade": "B",
      "confidence": 3,
      "lastReviewed": "15 December 2026",
      "analystSummary": "Evernorth earns 66/100 for a clear XRP-per-share mandate, demonstrated access to launch capital and named institutional partners. Concentration in XRP and limited evidence on realized yield and current liquidity constrain the score.",
      "treasuryModel": "XRP treasury and institutional deployment",
      "strengths": [
        "Clear attributable XRP-per-share objective.",
        "Demonstrated launch funding.",
        "Named institutional execution partners."
      ],
      "risks": [
        "XRP concentration and limited public operating history.",
        "Convertible debt and warrants can dilute common equity.",
        "Limited disclosure of current deployable reserves and realized yield."
      ],
      "improvements": [
        "Reconcile attributable XRP, unrestricted cash and diluted shares at the same date.",
        "Report deployment, withdrawal terms and realized yield after costs.",
        "Explain the per-share effects of conversions, warrant exercises and future financing."
      ],
      categories: categories([9, 6, 8, 3, 13, 9, 11, 7]),
    },
    sources: [
      {
        label: "Evernorth prospectus filed with the SEC",
        url: "https://www.sec.gov/Archives/edgar/data/2092592/000162828026068609/xrpn-20261030.htm",
        date: "30 Oct 2026",
      },
    ],
  },
  {
    slug: "remixpoint",
    name: "Remixpoint",
    ticker: "3825",
    exchange: "Tokyo Standard",
    country: "Japan",
    asset: "Bitcoin",
    assetLabel: "BTC",
    holdingsAsOf: "7 Dec 2026",
    holdingInputs: {"BTC": 1641.21268614},
    dataNote: "Estimated from 1,513.70923083 BTC disclosed on 2 December plus the 127.50345531 BTC purchase disclosed on 7 December. The company reported selling its altcoins on 1 September. NAV uses the tracker’s 1 December BTC price for comparison. Market cap uses the ¥185 close and approximately 143.37 million shares, estimated from the September share count and buybacks through November.",
    holdings: "≈ 1,641.21 BTC",
    treasuryNav: "≈ $99.4M",
    treasuryNavValue: 0.099436153,
    marketCap: "≈ $165.90M",
    marketCapValue: 0.165904014,
    mnav: "1.67x",
    marketCapAsOf: "1 Dec 2026",
    marketCapSource: "https://stockanalysis.com/quote/tyo/3825/history/",
    model: "Operating energy company with a Bitcoin treasury and lending program",
    rating: { status: "pending" },
    sources: [
      {
        label: "Remixpoint additional BTC purchase",
        url: "https://www.remixpoint.co.jp/corporate/ir/2026/11864",
        date: "7 Dec 2026",
      },
      {
        label: "Remixpoint holdings and lending disclosure",
        url: "https://fs2.magicalir.net/tdnet/2026/3825/20261201590047.pdf",
        date: "2 Dec 2026",
      },
      {
        label: "Remixpoint interim results and share count",
        url: "https://fs2.magicalir.net/tdnet/2026/3825/20261118582197.pdf",
        date: "13 Nov 2026",
      },
      {
        label: "Remixpoint share repurchases through November",
        url: "https://japanir.jp/wp-content/uploads/2026/12/3825-20261201-02.pdf",
        date: "1 Dec 2026",
      },
    ],
  },
];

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
    type: "website",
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

export default function TrackerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: publishedReports.length,
      itemListElement: publishedReports.map((report, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: report.name,
        url: `${baseUrl}/tracker/companies/${report.slug}`,
      })),
    },
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <Suspense
        fallback={
          <main className="min-h-screen bg-datx-black text-slate-100">
            <div className="container-frame py-14">Loading DATX tracker...</div>
          </main>
        }
      >
        <DatTrackerPrototype basePath="/tracker" companies={companies} publicMode snapshotDates={{ date: snapshot.date, priceDate: snapshot.priceDate }} />
      </Suspense>
      <CorporateHoldings />
      <PrivateCompanyBenchmarks />
      <section className="container-frame py-4 sm:py-6" aria-labelledby="treasury-assessment-title">
        <div className="border border-datx-line border-t-2 border-t-datx-accent bg-[#07111d] p-5 shadow-panel sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-datx-accent">
                For Public &amp; Private Businesses
              </p>
              <h2 id="treasury-assessment-title" className="mt-2 text-xl font-light text-white sm:text-2xl">
                Considering a digital asset treasury strategy?
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Request an independent DATX Treasury Assessment designed for publicly listed companies,
                privately held corporations, family-owned businesses, SMEs and family offices.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Evaluate treasury rationale, capital structure, financial resilience, governance,
                execution and long-term ownership alignment.
              </p>
            </div>
            <a className="button-primary shrink-0 self-start lg:self-center" href="/#assessment">
              Request Treasury Assessment →
            </a>
          </div>
        </div>
      </section>
      <section id="holdings-sources" className="container-frame scroll-mt-24 pb-8" aria-labelledby="holdings-sources-heading">
        <details className="border border-datx-line bg-datx-panel/60 p-5">
          <summary id="holdings-sources-heading" className="cursor-pointer text-sm font-semibold text-white">
            Holdings sources and qualifications
          </summary>
          <p className="mt-3 text-sm text-slate-300">
            USD crypto valuation uses the <a className="text-datx-accent" href="https://techupscale.com/crypto-market-watch-december-1-2026-bitcoin-at-60587-up-2-5-in-24-hours/">1 December CoinGecko-based snapshot at 13:59 UTC</a>.
            Market-cap dates appear below. Local currencies use the 1 December
            <a className="text-datx-accent" href="https://data.ecb.europa.eu/data/datasets/EXR"> ECB reference rates</a>.
          </p>
          <ul className="mt-3 space-y-3 text-sm text-slate-300">
            {companies.map((company) => (
              <li key={company.slug}>
                <span className="font-semibold text-slate-100">{company.name}</span>
                {company.dataNote && <p>{company.dataNote}</p>}
                {company.slug === "bitcoin-group" && (
                  <p>Market cap uses the Xetra close of €20.02 and 5 million shares disclosed in the half-year report.</p>
                )}
                {company.sources?.map((source) => (
                  <p key={source.url}><a className="text-datx-accent" href={source.url}>{source.label}</a> · {source.date}</p>
                ))}
                {company.marketCapSource && (
                  <p><a className="text-datx-accent" href={company.marketCapSource}>Market cap source</a> · {company.marketCapAsOf}</p>
                )}
              </li>
            ))}
          </ul>
        </details>
      </section>
      <SiteFooter />
    </>
  );
}
