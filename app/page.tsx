import {
  CapabilitySection,
  PhilosophySection,
  PreAdoptionAssessmentSection,
  StrategicNetworkSection,
  VisionSection,
  WorkflowSection,
} from "@/components/datx-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TreasuryQualitySection } from "@/components/treasury-quality-section";

function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-datx-line bg-datx-black">
      <div className="absolute inset-0 bg-[linear-gradient(105deg,#060a10_15%,#09131f_58%,#0b1624_100%)]" />
      <div className="container-frame relative flex min-h-[520px] items-center pb-14 pt-28 sm:min-h-[560px] lg:min-h-[620px]">
        <div className="w-full max-w-5xl">
          <h1 className="max-w-4xl text-4xl font-light tracking-tight text-white sm:text-6xl lg:text-7xl">
            Make a digital asset treasury decision your board can defend.
          </h1>
          <p className="mt-8 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg">
            Independent digital asset treasury assessments for public companies.
            Understand whether your balance sheet, governance and liquidity can
            support a proposed strategy before capital is committed.
          </p>
          <p className="mt-5 max-w-3xl text-base leading-8 text-datx-mist sm:text-lg">
            Identify constraints, compare allocation scenarios, and prepare the
            questions your board needs answered—including reasons to defer
            further evaluation.
          </p>
          <div className="mt-11 flex flex-col gap-4 sm:flex-row">
            <a className="button-primary" href="#assessment">
              Request Treasury Assessment
            </a>
            <a
              className="button-secondary gap-2"
              href="https://www.datxstrategy.com/tracker/companies/strategy"
            >
              View Public TQS Report
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function AssessmentSection() {
  return (
    <section className="section-space" id="assessment">
      <div className="container-frame">
        <div className="relative overflow-hidden border border-datx-line bg-datx-navy px-7 py-14 sm:px-14 sm:py-16 lg:px-20">
          <div className="absolute inset-y-0 right-0 hidden w-1/3 border-l border-datx-line bg-[linear-gradient(135deg,transparent,rgba(83,125,168,0.07))] lg:block" />
          <div className="relative max-w-3xl">
            <p className="eyebrow">Engage DATX</p>
            <h2 className="mt-5 text-3xl font-light text-white sm:text-4xl">
              Request a DATX Treasury Assessment
            </h2>
            <p className="body-copy mt-6">
              Tell us what your board is evaluating. We can discuss the scope of
              an independent assessment covering treasury suitability,
              governance, liquidity and risk before any commitment.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                className="button-primary"
                href="mailto:chrisnakayama@datxstrategy.com?subject=DATX%20Treasury%20Assessment%20Inquiry&body=Company%20and%20ticker%3A%0D%0ARole%3A%0D%0ATreasury%20question%20or%20objective%3A%0D%0AExpected%20decision%20timeline%3A%0D%0A"
              >
                Discuss a Treasury Assessment
              </a>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-400">
              A brief overview is enough to begin. Please do not include
              confidential financial information in your initial email.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Direct contact:{" "}
              <a
                className="text-datx-accent transition-colors hover:text-white"
                href="mailto:chrisnakayama@datxstrategy.com"
              >
                chrisnakayama@datxstrategy.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <TreasuryQualitySection />
        <CapabilitySection />
        <StrategicNetworkSection />
        <VisionSection />
        <PreAdoptionAssessmentSection />
        <PhilosophySection />
        <WorkflowSection />
        <AssessmentSection />
      </main>
      <SiteFooter />
    </>
  );
}
