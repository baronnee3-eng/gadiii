import { ArrowRight, Check } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { ButtonLink, SectionLabel } from "@/components/ui/primitives";

const steps = [
  {
    index: "01",
    title: "Request a consultation",
    text: "Tell us about your sites, PPE categories, and the workflows you want to improve.",
  },
  {
    index: "02",
    title: "We confirm a time",
    text: "The Gadii team reviews your request and confirms a suitable consultation slot.",
  },
  {
    index: "03",
    title: "Walk through Gadii together",
    text: "We demonstrate the platform against your operational context, then discuss next steps.",
  },
];

const qualities = [
  {
    title: "Tailored walkthrough",
    text: "Focused on your sites, inventory model, and approval flows.",
  },
  {
    title: "Operational context",
    text: "Discuss real PPE challenges, not generic sample clicks.",
  },
  {
    title: "Clear next steps",
    text: "Interested organisations can proceed to the paid Gadii offering.",
  },
];

export function DemoShell() {
  return (
    <div className="min-h-dvh bg-bg">
      <SiteHeader />
      <main id="main">
        <section className="border-b-2 border-ink">
          <div className="shell pb-12 pt-10 md:pb-16 md:pt-14">
            <SectionLabel index="01" label="Consultation-led demo" meta="Guided walkthrough" />

            <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <div>
                <h1 className="max-w-[15ch] text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[0.9] tracking-[-0.03em]">
                  See Gadii in a guided consultation.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft md:text-[1.0625rem]">
                  Gadii demos are conducted by our team so we can walk through your PPE workflows,
                  sites, and operational priorities. Request a consultation and we’ll prepare a
                  relevant walkthrough.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/contact">
                    Book a consultation <ArrowRight size={15} aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink href="/#intelligence" variant="secondary">
                    Explore AI capabilities
                  </ButtonLink>
                </div>
                <div className="mt-8 flex items-start gap-3 border-t border-ink/20 pt-5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-[3px] border border-ink bg-surface" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <p className="max-w-md text-xs leading-relaxed text-muted">
                    Submitting a consultation request does not automatically unlock product access.
                    Demo access is provided during the scheduled session.
                  </p>
                </div>
              </div>

              <div className="card overflow-hidden">
                <div className="stripes border-b-2 border-ink bg-highlight px-5 py-4">
                  <p className="label-mono text-ink/70">Demo format</p>
                  <p className="mt-1 font-display text-[1.6rem] font-bold uppercase leading-none text-ink">
                    Guided, not self-serve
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
                    <p className="label-mono text-highlight">No public sandbox</p>
                    <p className="mt-2 text-sm leading-relaxed text-surface/65">
                      Gadii is demonstrated live by the team, using your operational context rather
                      than a generic sample workspace.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {qualities.map((item) => (
                <div key={item.title} className="rounded-[10px] border-2 border-ink bg-surface p-5">
                  <span className="grid size-7 place-items-center rounded-[3px] border-2 border-ink bg-highlight-soft" aria-hidden="true">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <h2 className="mt-4 text-[1.05rem] leading-snug">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 rounded-[6px] border-2 border-ink bg-highlight-soft px-4 py-3 text-sm leading-relaxed text-ink-soft">
              <span className="font-bold text-ink">Public self-serve demo access is not available.</span>{" "}
              Product demonstrations are provided by the Gadii team during scheduled consultations.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
