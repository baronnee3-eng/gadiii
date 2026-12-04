import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { ButtonLink, SectionLabel } from "@/components/ui/primitives";

const steps = [
  {
    index: "01",
    title: "Request a consultation",
    text: "Tell us about your sites, PPE categories, and workflows.",
  },
  {
    index: "02",
    title: "We confirm a time",
    text: "We review your request and confirm a suitable slot.",
  },
  {
    index: "03",
    title: "Walk through Gadiii",
    text: "A tailored session, then clear next steps.",
  },
];

export function DemoShell() {
  return (
    <div className="min-h-dvh bg-bg">
      <SiteHeader />
      <main id="main">
        <section className="border-b-2 border-ink">
          <div className="shell pb-12 pt-10 md:pb-16 md:pt-14">
            <SectionLabel index="01" label="Consultation" meta="How it works" />

            <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <div>
                <h1 className="max-w-[15ch] text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[0.9] tracking-[-0.03em]">
                  See Gadiii in a guided consultation.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft md:text-[1.0625rem]">
                  A session built around your PPE workflows, sites, and priorities.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/contact">
                    Book a consultation <ArrowRight size={15} aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink href="/#intelligence" variant="secondary">
                    Explore AI capabilities
                  </ButtonLink>
                </div>
              </div>

              <div className="card overflow-hidden">
                <div className="stripes border-b-2 border-ink bg-highlight px-5 py-4">
                  <p className="label-mono text-ink/70">Format</p>
                  <p className="mt-1 font-display text-[1.6rem] font-bold uppercase leading-none text-ink">
                    Guided session
                  </p>
                </div>
                <div className="p-5">
                  <div className="space-y-0">
                    {steps.map((step) => (
                      <div key={step.index} className="flex gap-4 border-b border-ink/15 py-4 first:pt-0 last:border-b-0 last:pb-0">
                        <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-[3px] border-2 border-ink bg-bg font-mono text-[10px] font-semibold tabular-nums text-ink">
                          {step.index}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-ink">{step.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-[6px] border-2 border-ink bg-ink p-4 text-surface">
                    <p className="label-mono text-highlight">Built around your operation</p>
                    <p className="mt-2 text-sm leading-relaxed text-surface/65">
                      The session uses your sites and PPE context, not a generic sample workspace.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
