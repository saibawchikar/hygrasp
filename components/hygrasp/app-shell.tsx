import type { ReactNode } from "react";
import { STUDENT_AVATARS } from "@/lib/assets.ts";
import { cn } from "@/lib/utils.ts";

/**
 * Phone: single column. Tablet: soft device frame. Desktop (lg+): left
 * sidebar plus a wide content area so screens can use two columns.
 */
export default function AppShell({
  children,
  nav,
  sidebar,
}: {
  children: ReactNode;
  nav?: ReactNode;
  sidebar?: ReactNode;
}) {
  return (
    <div className="hygrasp-shell min-h-dvh bg-gradient-to-b from-sky-100 via-background to-background sm:px-6 sm:py-8 lg:flex lg:p-0">
      {sidebar && (
        <aside className="hygrasp-sidebar sticky top-0 hidden h-dvh w-72 shrink-0 flex-col border-r border-sky-200/60 bg-card/60 p-6 backdrop-blur-md lg:flex">
          {sidebar}
        </aside>
      )}
      <div className="hygrasp-content relative mx-auto flex min-h-dvh w-full max-w-[440px] flex-col overflow-x-clip bg-background sm:min-h-[calc(100dvh-4rem)] sm:rounded-[44px] sm:shadow-[0_40px_80px_-32px_oklch(0.55_0.1_232/0.35)] sm:ring-1 sm:ring-sky-200/70 lg:min-h-dvh lg:max-w-none lg:flex-1 lg:rounded-none lg:bg-transparent lg:shadow-none lg:ring-0">
        <main className={`hygrasp-main mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-6 pt-5 sm:px-5 lg:px-10 lg:py-8 ${nav ? "hygrasp-main-with-nav" : ""}`}>
          {children}
        </main>
        {nav && <div className="hygrasp-bottom-nav sticky bottom-0 z-20 mt-auto lg:hidden">{nav}</div>}
      </div>
    </div>
  );
}

export function TopBar({
  onLogoClick,
  right,
}: {
  onLogoClick?: () => void;
  right?: ReactNode;
}) {
  return (
    <header className="hygrasp-topbar flex items-center justify-between px-1 pb-4 lg:justify-end lg:pb-6">
      <button
        type="button"
        onClick={onLogoClick}
        disabled={!onLogoClick}
        className="cursor-pointer disabled:cursor-default lg:hidden"
        aria-label="Hygrasp home"
      >
        <img
          src="/hygrasp-logo-transparent.png"
          alt="Hygrasp"
          width={1230}
          height={420}
          className="h-9 w-auto"
        />
      </button>
      {right}
    </header>
  );
}

type Tone = "white" | "sky" | "soft" | "cream" | "primary";

const TONES: Record<Tone, string> = {
  white: "bg-card ring-1 ring-border/80",
  sky: "bg-sky-200/80",
  soft: "bg-sky-100",
  cream: "bg-muted ring-1 ring-border/60",
  primary: "bg-primary text-primary-foreground",
};

/** Chunky rounded color block — the core surface of the UI. */
export function Block({
  tone = "white",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("rounded-[28px] p-5", TONES[tone], className)}>{children}</div>;
}

export function IconChip({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-2xl bg-card text-primary shadow-[0_1px_0_oklch(0.6_0.12_232/0.15)] [&_svg]:size-[18px]",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Tag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-card/85 px-3 py-1.5 text-xs font-semibold text-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Stat({
  icon,
  value,
  label,
  className,
}: {
  icon: ReactNode;
  value: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <Block tone="white" className={cn("flex flex-col items-center gap-2 px-2 py-4 text-center", className)}>
      <IconChip className="bg-sky-100">{icon}</IconChip>
      <p className="font-display text-3xl font-bold leading-none tracking-tight">{value}</p>
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
    </Block>
  );
}

export function AvatarStack({ extra }: { extra?: number }) {
  return (
    <div className="flex items-center">
      {STUDENT_AVATARS.map((src, i) => (
          <span
            key={src}
            aria-hidden="true"
            className={cn(
              "flex size-8 items-center justify-center rounded-full bg-sky-100 text-[9px] font-bold text-accent-foreground ring-2 ring-card",
              i > 0 && "-ml-2.5",
            )}
          >
            {src}
          </span>
      ))}
      {extra !== undefined && (
        <span className="-ml-2.5 flex h-8 items-center rounded-full bg-card px-2.5 text-xs font-bold ring-2 ring-card">
          +{extra}
        </span>
      )}
    </div>
  );
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: ReadonlyArray<{ value: T; label: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex gap-1 rounded-full bg-muted p-1 ring-1 ring-border/60">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={cn(
            "h-10 flex-1 cursor-pointer rounded-full text-sm font-semibold transition-colors",
            opt.value === value
              ? "bg-card text-foreground shadow-sm ring-1 ring-border/70"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
