import { Link } from "react-router";
import SEO from "@/components/SEO";
import StructuredData from "@/components/StructuredData";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildLandingSchemas } from "@/lib/seo-landing-schemas";
import { landingPages, type LandingPageKey } from "@/lib/seo-landing-content";

function LandingPage({ pageKey }: { pageKey: LandingPageKey }) {
  const page = landingPages[pageKey];
  const schemas = buildLandingSchemas(page);
  return (
    <>
      <SEO />
      {schemas.map((schema) => <StructuredData key={schema.id} id={schema.id} value={schema.value} />)}

      <section className="bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold tracking-wide uppercase text-[#E8A0A0]">{page.eyebrow}</p>
            <h1 className="mt-4 font-serif text-4xl md:text-5xl font-bold leading-tight">{page.h1}</h1>
            <p className="mt-6 text-lg text-gray-300 max-w-3xl leading-relaxed">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild className="bg-[#A91D2D] hover:bg-[#8a1824] text-white rounded-full px-6">
                <Link to="/quote">
                  Request B2B Net Rates
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 rounded-full px-6">
                <Link to="/quote">
                  Request a Morocco Program
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 rounded-full px-6">
                <Link to="/b2b">
                  Become a B2B Partner
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F9F7F4] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              {page.trustItems && (
                <div className="bg-white rounded-2xl p-7 md:p-8 border border-gray-100 shadow-sm">
                  <p className="text-sm font-semibold text-[#A91D2D]">Morocco Incoming by Suenos Travel</p>
                  <h2 className="mt-2 font-serif text-2xl md:text-3xl font-bold text-[#1F2937]">
                    Licensed local partner for B2B Morocco programs
                  </h2>
                  <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {page.trustItems.map((item) => (
                      <div key={item} className="flex items-start gap-2 rounded-xl bg-[#F9F7F4] px-4 py-3 text-sm text-[#374151]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A91D2D]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl p-7 md:p-8 border border-gray-100 shadow-sm">
                <p className="text-sm font-semibold text-[#A91D2D]">{page.targetKeyword}</p>
                <h2 className="mt-2 font-serif text-2xl md:text-3xl font-bold text-[#1F2937]">{page.whyTitle}</h2>
                <p className="mt-4 text-[#4B5563] leading-relaxed">{page.whyText}</p>
              </div>

              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1F2937]">{page.providesTitle}</h2>
                <div className="mt-6 grid sm:grid-cols-2 gap-5">
                  {page.provides.map((item) => (
                    <div key={item} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                      <CheckCircle2 className="h-5 w-5 text-[#A91D2D]" />
                      <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1F2937]">{page.useCasesTitle}</h2>
                <div className="mt-6 grid sm:grid-cols-2 gap-5">
                  {page.useCases.map((item) => (
                    <div key={item} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                      <p className="text-sm text-[#4B5563] leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {page.contentSections?.map((section) => (
                <div key={section.title} className="bg-white rounded-2xl p-7 md:p-8 border border-gray-100 shadow-sm">
                  <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1F2937]">{section.title}</h2>
                  {section.intro && <p className="mt-4 text-[#4B5563] leading-relaxed">{section.intro}</p>}
                  {section.text && <p className="mt-4 text-[#4B5563] leading-relaxed">{section.text}</p>}
                  {section.items && (
                    <div className="mt-6 grid sm:grid-cols-2 gap-5">
                      {section.items.map((item) => (
                        item.path ? (
                          <Link key={item.title} to={item.path} className="block rounded-2xl border border-gray-100 bg-[#F9F7F4] p-5 transition-all hover:border-[#A91D2D]/40 hover:shadow-sm">
                            <h3 className="font-semibold text-[#1F2937]">{item.title}</h3>
                            <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">{item.description}</p>
                          </Link>
                        ) : (
                          <div key={item.title} className="rounded-2xl border border-gray-100 bg-[#F9F7F4] p-5">
                            <h3 className="font-semibold text-[#1F2937]">{item.title}</h3>
                            <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">{item.description}</p>
                          </div>
                        )
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {page.processSteps && (
                <div className="bg-white rounded-2xl p-7 md:p-8 border border-gray-100 shadow-sm">
                  <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1F2937]">
                    {page.processTitle ?? "How the B2B incoming process works"}
                  </h2>
                  <div className="mt-6 grid sm:grid-cols-3 gap-4">
                    {page.processSteps.map((step, index) => (
                      <div key={step} className="rounded-2xl border border-gray-100 bg-[#F9F7F4] p-5">
                        <p className="text-xs font-semibold text-[#A91D2D]">Step {index + 1}</p>
                        <h3 className="mt-2 font-semibold text-[#1F2937]">{step}</h3>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl p-7 md:p-8 border border-gray-100 shadow-sm">
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1F2937]">{page.localDmcTitle}</h2>
                <p className="mt-4 text-[#4B5563] leading-relaxed">{page.localDmcText}</p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {page.relatedLinks.slice(0, 5).map((item) => (
                    <Link key={item.path} to={item.path} className="text-[#A91D2D] font-medium hover:underline">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-7 md:p-8 border border-gray-100 shadow-sm" id="faq">
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1F2937]">FAQ</h2>
                <div className="mt-6 space-y-5">
                  {page.faq.map((item) => (
                    <div key={item.question}>
                      <h3 className="font-semibold text-[#1F2937]">{item.question}</h3>
                      <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
                <h2 className="font-serif text-xl font-bold text-[#1F2937]">Plan with a local Morocco DMC</h2>
                <p className="mt-3 text-sm text-[#6B7280] leading-relaxed">
                  Send your dates, group size, hotel level, target budget and client profile. Our local team will prepare a B2B proposal without adding public prices.
                </p>
                <div className="mt-5 space-y-3">
                  <Button asChild className="w-full bg-[#A91D2D] hover:bg-[#8a1824] text-white rounded-full">
                    <Link to="/quote">
                      Request B2B Net Rates
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full rounded-full">
                    <Link to="/quote">
                      Request a Morocco Program
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full rounded-full">
                    <Link to="/b2b">
                      Become a B2B Partner
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="font-semibold text-[#1F2937]">Useful links</h2>
                <ul className="mt-4 space-y-3 text-sm">
                  {page.relatedLinks.map((item) => (
                    <li key={item.path}>
                      <Link to={item.path} className="inline-flex items-center gap-1 text-[#A91D2D] font-medium hover:underline">
                        {item.label} <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <div className="mt-12 bg-[#1F2937] text-white rounded-2xl p-8 md:p-10 text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold">Ready to prepare a Morocco B2B proposal?</h2>
            <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
              Share your brief and our local Morocco team will help you shape a tailor-made program for your agency, group or corporate client.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button asChild className="bg-[#A91D2D] hover:bg-[#8a1824] text-white rounded-full px-6">
                <Link to="/quote">
                  Request B2B Net Rates
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 rounded-full px-6">
                <Link to="/b2b">
                  Become a B2B Partner
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function DmcMoroccoLanding() {
  return <LandingPage pageKey="dmcMorocco" />;
}

export function IncomingAgencyMoroccoLanding() {
  return <LandingPage pageKey="incomingAgencyMorocco" />;
}

export function MoroccoToursForTravelAgenciesLanding() {
  return <LandingPage pageKey="moroccoToursForTravelAgencies" />;
}

export function MoroccoGroupToursLanding() {
  return <LandingPage pageKey="moroccoGroupTours" />;
}

export function MiceMoroccoLanding() {
  return <LandingPage pageKey="miceMorocco" />;
}
