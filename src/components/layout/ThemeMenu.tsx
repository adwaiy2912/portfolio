import { useEffect, useRef, useState } from "react";
import { useTheme, type Theme } from "@/hooks/useTheme";
import { cn } from "@/utils/cn";
import {
  AutoIcon,
  ChevronDownIcon,
  MoonIcon,
  SunIcon,
} from "./Icons";

const OPTIONS: { value: Theme; label: string; icon: typeof SunIcon }[] = [
  { value: "auto", label: "Automatic", icon: AutoIcon },
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
];

export function ThemeMenu() {
  const { theme, resolved, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  const ActiveIcon = resolved === "dark" ? MoonIcon : SunIcon;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "inline-flex items-center gap-1 px-2 py-1.5",
          "text-link text-sm rounded-sm",
          "hover:bg-panel-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
        )}
        title="Appearance"
      >
        <ActiveIcon className="w-4 h-4" />
        <span className="hidden sm:inline">Appearance</span>
        <ChevronDownIcon className="w-3 h-3" />
      </button>
      {open && (
        <div
          role="menu"
          className={cn(
            "absolute right-0 mt-1 z-30 min-w-44",
            "bg-page border border-border shadow-md",
          )}
        >
          <div className="px-3 py-2 text-xs uppercase tracking-wide text-muted border-b border-border-light">
            Appearance
          </div>
          {OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const selected = theme === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => {
                  setTheme(opt.value);
                  setOpen(false);
                }}
                className={cn(
                  "w-full text-left px-3 py-1.5 text-sm",
                  "flex items-center gap-2",
                  selected ? "bg-panel-2 font-semibold" : "hover:bg-panel",
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{opt.label}</span>
                {selected && (
                  <span className="ml-auto text-xs text-muted">selected</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
