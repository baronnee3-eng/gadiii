"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { BrandMark, ButtonLink } from "@/components/ui/primitives";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden border-b border-ink/20 bg-bg-subtle sm:block">
        <div className="shell flex h-8 items-center justify-between gap-4">
          <p className="label-mono flex items-center gap-2 text-ink-soft">
            <span className="size-1.5 rounded-full border border-ink bg-highlight" aria-hidden="true" />
            AI-powered PPE operations
          </p>
          <p className="label-mono hidden text-muted sm:block">
            Consultation-led · No self-serve demo
          </p>
        </div>
      </div>

      <div className="border-b-2 border-ink bg-bg/95 backdrop-blur-sm">
        <div className="shell flex h-[76px] items-center justify-between gap-6">
          <BrandMark />

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`border-b-2 pb-1 text-[13px] font-bold tracking-[-0.01em] transition-colors duration-150 ${
                    active
                      ? "border-ink text-ink"
                      : "border-transparent text-ink-soft hover:border-ink hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <ButtonLink href="/contact" size="sm">Book a consultation</ButtonLink>
          </div>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[4px] border-2 border-ink bg-surface text-ink shadow-[2px_2px_0_var(--ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="max-h-[calc(100dvh-78px)] overflow-y-auto border-b-2 border-ink bg-surface md:hidden">
          <nav className="shell flex flex-col py-4" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-line py-3.5 text-[15px] font-bold text-ink"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2.5 pt-5">
              <ButtonLink href="/contact" size="md" className="w-full" onClick={() => setOpen(false)}>
                Book a consultation
              </ButtonLink>
              <ButtonLink href="/#intelligence" variant="secondary" size="md" className="w-full" onClick={() => setOpen(false)}>
                Explore AI capabilities
              </ButtonLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
