import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { BookOpen, House, Mic, Send } from "lucide-react";
import { cn } from "@/lib/utils.ts";

export type NavKey = "home" | "record" | "pack" | "share";

const ITEMS: ReadonlyArray<{ key: NavKey; label: string; icon: LucideIcon }> = [
  { key: "home", label: "Home", icon: House },
  { key: "record", label: "Record", icon: Mic },
  { key: "pack", label: "Study Pack", icon: BookOpen },
  { key: "share", label: "Share", icon: Send },
];

/** Desktop sidebar: logo, the same nav items, class card and tagline. */
export function SideNav({
  active,
  enabled,
  onSelect,
  onLogoClick,
  footer,
}: {
  active: NavKey | undefined;
  enabled: Record<NavKey, boolean>;
  onSelect: (key: NavKey) => void;
  onLogoClick?: () => void;
  footer?: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col gap-8">
      <button
        type="button"
        onClick={onLogoClick}
        disabled={!onLogoClick}
        className="w-fit cursor-pointer disabled:cursor-default"
        aria-label="Hygrasp home"
      >
        <img src="/hygrasp-logo-transparent.png" alt="Hygrasp" width={1230} height={420} className="h-9 w-auto" />
      </button>

      <nav className="flex flex-col gap-1.5">
        <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          Classroom
        </p>
        {ITEMS.map(({ key, label, icon: Icon }) => {
          const isActive = key === active;
          return (
            <button
              key={key}
              type="button"
              disabled={!enabled[key] && !isActive}
              onClick={() => onSelect(key)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex h-12 cursor-pointer items-center gap-3 rounded-2xl px-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                isActive
                  ? "bg-primary text-primary-foreground shadow-lg shadow-sky-400/30"
                  : "text-muted-foreground hover:bg-sky-100 hover:text-foreground",
              )}
            >
              <Icon className="size-5" />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="hygrasp-sidebar-footer mt-auto space-y-4">{footer}</div>
    </div>
  );
}

export default function BottomNav({
  active,
  enabled,
  onSelect,
}: {
  active: NavKey;
  enabled: Record<NavKey, boolean>;
  onSelect: (key: NavKey) => void;
}) {
  return (
    <nav className="bg-gradient-to-t from-background via-background/90 to-transparent px-4 pb-4 pt-4">
      <div className="flex items-center justify-between gap-1 rounded-full bg-card/90 p-1.5 shadow-[0_16px_40px_-16px_oklch(0.5_0.1_232/0.45)] ring-1 ring-border/80 backdrop-blur-md">
        {ITEMS.map(({ key, label, icon: Icon }) => {
          const isActive = key === active;
          return (
            <button
              key={key}
              type="button"
              disabled={!enabled[key] && !isActive}
              onClick={() => onSelect(key)}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-35",
                isActive
                  ? "flex-[2.2] bg-primary px-4 text-primary-foreground"
                  : "flex-1 text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="size-5" />
              {isActive && <span className="truncate">{label}</span>}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
