import Link from "next/link";
import { site } from "@/lib/site";
import { BrandMark, ButtonLink } from "@/components/ui/primitives";

const productLinks = [
  { label: "Platform", href: "/#platform" },
  { label: "AI intelligence", href: "/#intelligence" },
  { label: "Industries", href: "/#industries" },
  { label: "Book a consultation", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-bg-subtle">
      <div className="shell py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <BrandMark />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-soft">
              PPE management and operational intelligence for organisations that need clear records,
              timely action, and accountable operations.
            </p>
            <div className="mt-7">
              <ButtonLink href="/contact" size="sm">Book a consultation</ButtonLink>
            </div>
          </div>

          <div>
            <p className="label-mono mb-5 text-muted">Product</p>
            <ul className="space-y-3 text-sm font-medium text-ink-soft">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-mono mb-5 text-muted">Contact</p>
            <ul className="space-y-3 text-sm font-medium text-ink-soft">
              <li>
                <Link href="/contact" className="transition-colors hover:text-ink">
                  Request a walkthrough
                </Link>
              </li>
              <li>
                <Link href="/demo" className="transition-colors hover:text-ink">
                  About our demo process
                </Link>
              </li>
            </ul>
            <p className="mt-6 max-w-xs text-xs leading-relaxed text-muted">
              Product demonstrations are conducted by the Gadii team during scheduled consultations.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-ink/20">
        <div className="shell flex flex-col gap-2 py-4 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em]">
            Illustrative interface data is synthetic
          </p>
        </div>
      </div>
    </footer>
  );
}
