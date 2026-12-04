import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { site } from "@/lib/site";

type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse" | "dark";
type ButtonSize = "sm" | "md";

const variantClass: Record<ButtonVariant, string> = {
  primary:
    "bg-highlight text-ink border-ink shadow-[2px_2px_0_var(--ink)] hover:shadow-[4px_4px_0_var(--ink)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
  secondary:
    "bg-surface text-ink border-ink shadow-[2px_2px_0_var(--ink)] hover:shadow-[4px_4px_0_var(--ink)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
  ghost:
    "bg-transparent text-ink border-transparent hover:bg-surface-muted",
  inverse:
    "bg-surface text-ink border-surface shadow-[2px_2px_0_rgba(255,252,245,0.32)] hover:shadow-[4px_4px_0_rgba(255,252,245,0.32)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-highlight",
  dark:
    "bg-ink text-surface border-ink shadow-[2px_2px_0_var(--ink)] hover:shadow-[4px_4px_0_var(--ink)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
};

const sizeClass: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-[12.5px] gap-2",
  md: "h-12 px-5 text-[13.5px] gap-2.5",
};

function buttonClasses(variant: ButtonVariant, size: ButtonSize, className = "") {
  return `inline-flex items-center justify-center rounded-[4px] border-2 font-bold tracking-[-0.01em] transition-[background-color,border-color,color,transform,box-shadow] duration-150 ease-out disabled:opacity-50 disabled:pointer-events-none ${variantClass[variant]} ${sizeClass[size]} ${className}`.trim();
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return <button className={buttonClasses(variant, size, className)} {...props} />;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  onClick,
}: {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={buttonClasses(variant, size, className)} onClick={onClick}>
      {children}
    </Link>
  );
}

export function SectionLabel({
  index,
  label,
  meta,
  dark = false,
}: {
  index: string;
  label: string;
  meta?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b pb-3 ${
        dark ? "border-surface/25" : "border-ink/25"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-6 min-w-6 place-items-center rounded-[3px] border-2 border-ink bg-highlight px-1 font-mono text-[10px] font-semibold tabular-nums text-ink">
          {index}
        </span>
        <span className={`label-mono ${dark ? "text-surface/75" : "text-ink"}`}>{label}</span>
      </div>
      {meta ? <span className={`label-mono ${dark ? "text-surface/60" : "text-muted"}`}>{meta}</span> : null}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${className}`.trim()}>
      {eyebrow ? (
        <p className={`label-mono mb-4 ${dark ? "text-surface/60" : "text-signal-deep"}`}>{eyebrow}</p>
      ) : null}
      <h2 className={`text-[clamp(2rem,4.4vw,3.5rem)] leading-[0.95] ${dark ? "text-surface" : "text-ink"}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 max-w-2xl text-base leading-relaxed md:text-[1.0625rem] ${dark ? "text-surface/70" : "text-ink-soft"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function BrandMark({ showSubline = true }: { showSubline?: boolean }) {
  return (
    <Link href="/" className="group inline-flex w-fit items-center gap-3" aria-label={`${site.name} home`}>
      <span className="grid size-9 place-items-center rounded-[4px] border-2 border-ink bg-ink font-display text-[1.1rem] font-bold leading-none text-surface shadow-[2px_2px_0_var(--highlight)] transition-transform duration-150 group-hover:-translate-y-0.5">
        G
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[1.45rem] font-bold uppercase leading-none tracking-[0.01em] text-ink">
          {site.name}
        </span>
        {showSubline ? (
          <span className="mt-1 font-mono text-[9px] font-semibold uppercase leading-none tracking-[0.16em] text-muted">
            PPE operations
          </span>
        ) : null}
      </span>
    </Link>
  );
}
