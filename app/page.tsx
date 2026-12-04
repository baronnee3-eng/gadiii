import {
  ArrowRight,
  BarChart3,
  Boxes,
  Check,
  ClipboardCheck,
  FileSearch,
  MessageSquareText,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import {
  ButtonLink,
  SectionHeading,
  SectionLabel,
} from "@/components/ui/primitives";

const problems = [
  { title: "Fragmented stock records", text: "Stock records spread across spreadsheets and inboxes." },
  { title: "Untraceable allocation", text: "PPE issued without a clear allocation trail." },
  { title: "Inconsistent inspections", text: "Inspections missed or recorded inconsistently." },
  { title: "Mistimed replacements", text: "Replacements triggered too late, or too early." },
  { title: "Uninformed procurement", text: "Procurement decisions made without usage evidence." },
  { title: "Delayed multi-site visibility", text: "Multi-site visibility arriving after the problem." },
];

const modules = [
  { code: "INV", icon: Boxes, title: "Inventory & warehouses", text: "Track stock by site, category, quantity, and movement history." },
  { code: "ALL", icon: Users, title: "Employee allocation", text: "See who has what, when it was issued, and what is due." },
  { code: "INS", icon: ClipboardCheck, title: "Inspections", text: "Record outcomes, attach evidence, and follow up on failures." },
  { code: "PRC", icon: Truck, title: "Procurement", text: "Connect demand, suppliers, purchase orders, and receipts." },
  { code: "RPT", icon: BarChart3, title: "Reporting", text: "Review consumption, cost, compliance, and site performance." },
  { code: "CMP", icon: ShieldCheck, title: "Compliance records", text: "Keep certificates, policies, and training records accessible." },
];

const aiCapabilities = [
  { tag: "Inventory", icon: Boxes, title: "Intelligent inventory management", text: "Keep stock, allocation, and movement records connected so teams can act from a current operational picture." },
  { tag: "Analysis", icon: BarChart3, title: "Stock monitoring & usage analysis", text: "Track consumption patterns across sites and categories to understand where PPE demand is changing." },
  { tag: "Requests", icon: MessageSquareText, title: "PPE request analysis", text: "Review request patterns and approval context to identify bottlenecks, urgency, and recurring demand." },
  { tag: "Forecast", icon: FileSearch, title: "Predictive stock insights", text: "Surface depletion risk early using historical usage, minimum levels, and operational activity." },
  { tag: "Replenish", icon: Truck, title: "Replenishment recommendations", text: "Prepare reorder suggestions with supporting context for procurement teams to review and approve." },
  { tag: "Exceptions", icon: ShieldCheck, title: "Alerts & exception detection", text: "Flag anomalies, overdue inspections, and unusual usage so issues are addressed before they escalate." },
];

const industries = [
  { name: "Manufacturing", detail: "High-volume distribution, department usage, and replacement planning." },
  { name: "Construction", detail: "Multi-site allocation, contractor workflows, and field inspections." },
  { name: "Oil & gas", detail: "Traceable equipment, certification records, and audit-ready histories." },
  { name: "Mining", detail: "Harsh-condition equipment tracking and inspection discipline." },
  { name: "Healthcare", detail: "Consumable control, availability, and compliance documentation." },
  { name: "Logistics", detail: "Warehouse visibility, movement history, and replenishment signals." },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* Hero */}
        <section className="relative overflow-hidden border-b-2 border-ink bg-bg">
          <div className="shell pb-10 pt-10 md:pb-14 md:pt-14">
            <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:items-start lg:gap-14 xl:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-[4px] border-2 border-ink bg-highlight px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                    AI-powered PPE management
                  </span>
                  <span className="rounded-[4px] border border-ink/25 bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                    Operational intelligence
                  </span>
                </div>
                <h1 className="mt-7 text-[clamp(2.5rem,6.35vw,5.5rem)] leading-[0.88] tracking-[-0.03em] animate-rise max-[380px]:text-[2.2rem]">
                  <span className="block">PPE operations,</span>
                  <span className="block">before they</span>
                  <span className="block">become problems.</span>
                </h1>
              </div>

              <div className="flex flex-col gap-6 lg:pb-1">
                <p className="max-w-lg text-base leading-relaxed text-ink-soft md:text-[1.0625rem]">
                  Gadii is an AI-powered PPE management platform that helps organisations
                  intelligently manage protective equipment, monitor inventory, analyse usage
                  and make better operational decisions.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/contact">
                    Book a consultation <ArrowRight size={15} aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink href="/#intelligence" variant="secondary">
                    Explore AI capabilities
                  </ButtonLink>
                </div>
                <div className="flex items-start gap-3 border-t border-ink/20 pt-4">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-[3px] border border-ink bg-surface" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <p className="text-xs leading-relaxed text-muted">
                    Demos are tailored and conducted by the Gadii team during a scheduled consultation.
                  </p>
                </div>
              </div>
            </div>

            {/* Operational intelligence specimen */}
            <div className="mt-12 md:mt-16">
              <div className="overflow-hidden rounded-[10px] border-2 border-ink bg-surface shadow-[6px_6px_0_var(--ink)]">
                <div className="stripes flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b-2 border-ink bg-bg-subtle px-4 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="size-2.5 rounded-full border-2 border-ink bg-highlight" aria-hidden="true" />
                    <span className="label-mono text-ink">Gadii / operations specimen</span>
                  </div>
                  <span className="label-mono text-muted">Illustrative interface · synthetic data</span>
                </div>

                <div className="bg-surface p-4 md:p-5">
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                      ["Available stock", "12,482", "Across 4 warehouses"],
                      ["Pending requests", "18", "6 awaiting approval"],
                      ["Overdue inspections", "7", "2 critical assets"],
                      ["Replacement risk", "24", "Next 30 days"],
                    ].map(([label, value, note]) => (
                      <div key={label} className="rounded-[6px] border-2 border-ink/15 bg-bg/60 p-4">
                        <p className="label-mono text-[10px] text-muted">{label}</p>
                        <p className="mt-2 font-display text-[2rem] font-bold leading-none tracking-[-0.02em] tabular-nums">
                          {value}
                        </p>
                        <p className="mt-2 text-xs leading-snug text-muted">{note}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 grid gap-3 lg:grid-cols-[1.45fr_1fr]">
                    <div className="rounded-[6px] border-2 border-ink bg-surface p-4 md:p-5">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <p className="label-mono text-ink">AI insight</p>
                        <span className="rounded-[3px] border border-ink/30 bg-highlight-soft px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink">
                          Action required
                        </span>
                      </div>
                      <p className="max-w-2xl text-sm leading-relaxed text-ink-soft md:text-[15px]">
                        Safety gloves at Ogun Production Facility are being consumed 34% faster
                        than the 90-day average. At the current rate, available stock may fall below
                        the minimum threshold within 12 days.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-[3px] border border-ink/20 bg-bg px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                          Source: inventory + issuance
                        </span>
                        <span className="rounded-[3px] border border-ink/20 bg-bg px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                          Confidence: high
                        </span>
                      </div>
                    </div>

                    <div className="rounded-[6px] border-2 border-ink bg-highlight-soft p-4 md:p-5">
                      <p className="label-mono text-ink">Suggested action</p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                        Prepare a reorder request for 240 pairs of cut-resistant gloves for Ogun
                        WH-A. Route to procurement for approval.
                      </p>
                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink/25 pt-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/60">
                          Human approval required
                        </span>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">
                          Draft pending approval
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-right font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                Specimen only. Gadii is demonstrated live during consultation.
              </p>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="section-pad border-b border-ink/20 bg-surface">
          <div className="shell">
            <SectionLabel index="01" label="The problem" meta="Six operational gaps" />
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <SectionHeading
                eyebrow="Where PPE operations break down"
                title="The gaps between tools become the risk."
                description="The issue is rarely a lack of effort. It is missing visibility: stock, people, inspections, and purchasing decisions living in different places."
              />
              <div className="grid gap-x-10 sm:grid-cols-2">
                {problems.map((item) => (
                  <div key={item.title} className="border-t border-ink/20 py-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-1.5 size-2 shrink-0 rounded-[1px] border border-ink bg-signal" aria-hidden="true" />
                      <div>
                        <h3 className="text-[15px] font-bold leading-snug text-ink">{item.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Platform */}
        <section id="platform" className="section-pad scroll-mt-32 border-b-2 border-ink bg-bg">
          <div className="shell">
            <SectionLabel index="02" label="Platform" meta="Six modules · One operational record" />
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <SectionHeading
                title="One operational record for the PPE lifecycle."
                description="From receiving stock to retirement, every action leaves a traceable record. Modules share data instead of creating another silo."
              />
              <div className="hidden pb-1 lg:block">
                <span className="inline-flex items-center gap-2 rounded-[4px] border-2 border-ink bg-surface px-3 py-2 label-mono text-ink">
                  <span className="size-1.5 rounded-full border border-ink bg-highlight" aria-hidden="true" />
                  Connected by design
                </span>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {modules.map(({ code, icon: Icon, title, text }) => (
                <article key={title} className="card overflow-hidden">
                  <div className="stripes flex items-center justify-between gap-3 border-b-2 border-ink bg-highlight-soft px-4 py-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                      {code}
                    </span>
                    <span className="grid size-8 place-items-center rounded-[4px] border-2 border-ink bg-surface text-ink">
                      <Icon size={16} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-[1.1rem] font-bold leading-snug text-ink">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* AI intelligence */}
        <section
          id="intelligence"
          className="relative scroll-mt-32 overflow-hidden border-b-2 border-ink bg-ink text-surface"
        >
          <div className="stripes-dark absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative shell section-pad">
            <SectionLabel index="03" label="AI intelligence" meta="Human-reviewed outputs" dark />
            <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-end lg:gap-16">
              <SectionHeading
                dark
                title="Operational intelligence built into every decision."
                description="Gadii uses AI to help teams monitor stock, understand usage, detect exceptions, and plan replenishment. Insights support operational decisions while your team retains control over approvals and actions."
              />
              <div className="rounded-[10px] border-2 border-surface/25 bg-surface/5 p-5 md:p-6">
                <p className="font-serif text-[1.55rem] italic leading-snug text-surface/90">
                  “The AI prepares the next action. Your team decides.”
                </p>
                <p className="label-mono mt-4 text-surface/60">Operating principle</p>
              </div>
            </div>

            <div className="mt-12 grid gap-px overflow-hidden rounded-[10px] border-2 border-surface/25 bg-surface/20 md:grid-cols-2 xl:grid-cols-3">
              {aiCapabilities.map(({ tag, icon: Icon, title, text }) => (
                <article key={title} className="bg-ink p-5 md:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <Icon size={20} strokeWidth={1.75} className="text-highlight" aria-hidden="true" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-surface/60">
                      {tag}
                    </span>
                  </div>
                  <h3 className="mt-7 text-[1.1rem] font-bold leading-snug text-surface">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-surface/60">{text}</p>
                </article>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2 rounded-[6px] border border-surface/20 bg-surface/5 px-4 py-3 text-xs text-surface/55 sm:flex-row sm:items-center sm:justify-between">
              <p>Insights support operational decisions. Consequential changes require approval.</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-surface/55">
                Human-in-the-loop
              </p>
            </div>
          </div>
        </section>

        {/* Industries */}
        <section id="industries" className="section-pad scroll-mt-32 border-b border-ink/20 bg-surface">
          <div className="shell">
            <SectionLabel index="04" label="Industries" meta="Configurable deployment" />
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
              <SectionHeading
                eyebrow="Where Gadii fits"
                title="Built for operations where PPE is not optional."
                description="The platform is configurable across industries, with initial validation focused on manufacturing and construction environments."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {industries.map((industry) => (
                  <div key={industry.name} className="rounded-[10px] border-2 border-ink bg-bg/60 p-5">
                    <h3 className="text-[1.05rem] font-bold leading-snug text-ink">{industry.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{industry.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Consultation */}
        <section className="section-pad bg-bg">
          <div className="shell">
            <SectionLabel index="05" label="Consultation" meta="Tailored walkthrough" />
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="card relative overflow-hidden bg-highlight p-7 md:p-9">
                <p className="label-mono text-ink/70">Consultation-led demo</p>
                <h2 className="mt-5 max-w-md text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[0.95]">
                  See Gadii in the context of your operation.
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-soft">
                  Our team walks you through the platform during a scheduled consultation, tailored
                  to your sites, workflows, and PPE challenges. No public sandbox required.
                </p>
                <div className="mt-7">
                  <ButtonLink
                    href="/contact"
                    variant="dark"
                  >
                    Book a consultation <ArrowRight size={15} aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>

              <div className="card relative overflow-hidden border-ink bg-ink p-7 text-surface md:p-9">
                <div className="stripes-dark absolute inset-0 opacity-40" aria-hidden="true" />
                <div className="relative">
                  <p className="label-mono text-surface/60">From consultation to rollout</p>
                  <h2 className="mt-5 max-w-md text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[0.95] text-surface">
                    Evaluate, then move to production.
                  </h2>
                  <p className="mt-5 max-w-md text-sm leading-relaxed text-surface/65">
                    After the consultation, interested organisations can proceed to a paid Gadii
                    workspace configured for their teams, sites, and approval flows.
                  </p>
                  <div className="mt-7">
                    <ButtonLink href="/#intelligence" variant="inverse">
                      Explore AI capabilities
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
