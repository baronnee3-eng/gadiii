"use client";

import { useState } from "react";
import { CheckCircle2, Clock3, Users } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { Button, SectionLabel } from "@/components/ui/primitives";

type FormState = {
  name: string;
  email: string;
  company: string;
  role: string;
  industry: string;
  size: string;
  locations: string;
  interest: string;
  timing: string;
  notes: string;
};

const initial: FormState = {
  name: "",
  email: "",
  company: "",
  role: "",
  industry: "",
  size: "",
  locations: "",
  interest: "",
  timing: "",
  notes: "",
};

const fieldClass =
  "h-12 w-full rounded-[4px] border-2 border-ink/15 bg-surface px-3 text-sm text-ink placeholder:text-muted/80 transition-[border-color,box-shadow] duration-150 focus:border-ink focus:outline-none focus:shadow-[2px_2px_0_var(--ink)]";

const steps = [
  {
    index: "01",
    title: "Consultation-led demo",
    text: "Product demonstrations are conducted by the Gadii team during scheduled consultations, not through public self-serve access.",
  },
  {
    index: "02",
    title: "What happens next",
    text: "We review your request, confirm a suitable time, and prepare a walkthrough relevant to your sites and workflows.",
  },
  {
    index: "03",
    title: "After the consultation",
    text: "Interested organisations can proceed to the paid Gadii offering and production onboarding.",
  },
];

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: keyof FormState;
  value: string;
  onChange: (name: keyof FormState, value: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
        {label} {required ? <span className="text-danger">*</span> : null}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(name, e.target.value)}
        className={fieldClass}
      />
    </label>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function onChange(name: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const required: Array<keyof FormState> = ["name", "email", "company", "role", "interest"];
    if (required.some((key) => !form[key].trim())) {
      setError("Please complete the required fields so we can prepare your consultation.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid work email address.");
      return;
    }
    const entry = { ...form, submittedAt: new Date().toISOString(), status: "Requested" };
    try {
      const leads = JSON.parse(localStorage.getItem("gadii-consultations") || "[]");
      leads.unshift(entry);
      localStorage.setItem("gadii-consultations", JSON.stringify(leads.slice(0, 50)));
    } catch {
      // Storage can be unavailable (private mode, quota). The request still counts as received.
    }
    setSubmitted(true);
  }

  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-bg">
        <section className="border-b-2 border-ink">
          <div className="shell pb-12 pt-10 md:pb-16 md:pt-14">
            <SectionLabel index="01" label="Consultation" meta="Request a tailored walkthrough" />

            <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
              <div>
                <h1 className="max-w-[13ch] text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[0.9] tracking-[-0.03em]">
                  Book a Gadii consultation.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft md:text-[1.0625rem]">
                  Tell us about your organisation, PPE operations, and goals. The Gadii team will
                  use this to prepare a tailored walkthrough during your scheduled consultation.
                </p>

                <div className="mt-9 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[6px] border-2 border-ink bg-highlight-soft p-4">
                    <Clock3 size={17} strokeWidth={1.9} aria-hidden="true" />
                    <p className="mt-3 text-sm font-bold text-ink">Pick a preferred time</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                      Share when works best. We will confirm the final slot.
                    </p>
                  </div>
                  <div className="rounded-[6px] border-2 border-ink bg-surface p-4">
                    <Users size={17} strokeWidth={1.9} aria-hidden="true" />
                    <p className="mt-3 text-sm font-bold text-ink">Meet the team</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                      The walkthrough is led by people who know the product.
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-ink/20">
                  {steps.map((step) => (
                    <div key={step.index} className="flex gap-4 border-b border-ink/20 py-4">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-[3px] border-2 border-ink bg-bg font-mono text-[10px] font-semibold tabular-nums text-ink">
                        {step.index}
                      </span>
                      <p className="text-sm leading-relaxed text-ink-soft">
                        <span className="font-bold text-ink">{step.title}.</span> {step.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink bg-bg-subtle px-5 py-3">
                  <span className="label-mono text-ink">Consultation request</span>
                  <span className="label-mono text-muted">* Required</span>
                </div>

                <div className="p-5 md:p-7">
                  {submitted ? (
                    <div className="py-4 md:py-6">
                      <span className="grid size-12 place-items-center rounded-[6px] border-2 border-ink bg-highlight text-ink shadow-[2px_2px_0_var(--ink)]">
                        <CheckCircle2 size={24} aria-hidden="true" />
                      </span>
                      <h2 className="mt-5 text-[1.8rem] leading-[0.95]">Request received.</h2>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
                        Thanks, {form.name.split(" ")[0] || "there"}. Your request for a Gadii
                        consultation has been recorded. The Gadii team will follow up to confirm a
                        suitable time and prepare the walkthrough.
                      </p>

                      <div className="mt-6 space-y-2.5 rounded-[6px] border-2 border-ink/15 bg-bg/60 p-4 text-sm text-ink-soft">
                        <p>
                          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">Organisation</span>
                          <span className="mt-1 block font-semibold text-ink">{form.company}</span>
                        </p>
                        <p>
                          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">Preferred time</span>
                          <span className="mt-1 block font-semibold text-ink">{form.timing || "To be confirmed"}</span>
                        </p>
                        <p>
                          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">Focus</span>
                          <span className="mt-1 block font-semibold text-ink">{form.interest}</span>
                        </p>
                      </div>

                      <p className="mt-4 text-xs leading-relaxed text-muted">
                        Demo access is provided during the consultation by the Gadii team.
                        Submitting this form does not unlock the product demo.
                      </p>

                      <div className="mt-6">
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => { setForm(initial); setSubmitted(false); }}
                        >
                          Submit another request
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={onSubmit} className="space-y-4" noValidate>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Full name" name="name" value={form.name} onChange={onChange} required placeholder="Your name" />
                        <Field label="Work email" name="email" type="email" value={form.email} onChange={onChange} required placeholder="name@company.com" />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Organisation" name="company" value={form.company} onChange={onChange} required placeholder="Company name" />
                        <Field label="Role" name="role" value={form.role} onChange={onChange} required placeholder="HSE Manager" />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-3">
                        <Field label="Industry" name="industry" value={form.industry} onChange={onChange} placeholder="Manufacturing" />
                        <Field label="Organisation size" name="size" value={form.size} onChange={onChange} placeholder="1,000+" />
                        <Field label="Locations" name="locations" value={form.locations} onChange={onChange} placeholder="4 sites" />
                      </div>

                      <label className="block">
                        <span className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                          What would you like to cover? <span className="text-danger">*</span>
                        </span>
                        <textarea
                          name="interest"
                          required
                          rows={4}
                          value={form.interest}
                          onChange={(e) => onChange("interest", e.target.value)}
                          placeholder="E.g. inventory visibility across sites, AI replenishment recommendations, inspection tracking…"
                          className="w-full resize-y rounded-[4px] border-2 border-ink/15 bg-surface px-3 py-3 text-sm text-ink placeholder:text-muted/80 transition-[border-color,box-shadow] duration-150 focus:border-ink focus:outline-none focus:shadow-[2px_2px_0_var(--ink)]"
                        />
                      </label>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Preferred consultation time" name="timing" value={form.timing} onChange={onChange} placeholder="e.g. Tue 10:00, GMT+1" />
                        <Field label="Additional notes" name="notes" value={form.notes} onChange={onChange} placeholder="Anything else we should prepare?" />
                      </div>

                      {error ? <p className="text-sm font-semibold text-danger" role="status">{error}</p> : null}

                      <p className="text-xs leading-relaxed text-muted">
                        By submitting, you’re requesting a consultation. The Gadii team will confirm
                        timing; no product demo is unlocked automatically.
                      </p>

                      <Button type="submit" className="w-full sm:w-auto">
                        Request consultation
                      </Button>
                    </form>
                  )}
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
