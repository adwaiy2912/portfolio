import { useEffect, useMemo, useRef, useState } from "react";
import {
  buildSearchIndex,
  fuzzyMatch,
  type SearchItem,
} from "@/utils/searchIndex";
import { cn } from "@/utils/cn";
import { SearchIcon } from "./Icons";

type Props = {
  onNavigate?: () => void;
};

export function SearchBox({ onNavigate }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const items = useMemo<SearchItem[]>(() => buildSearchIndex(), []);
  const matches = useMemo(() => fuzzyMatch(query, items), [query, items]);

  useEffect(() => setActiveIdx(0), [query]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  const choose = (item: SearchItem) => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
    requestAnimationFrame(() => {
      const target = document.querySelector(item.href);
      if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState({}, "", item.href);
      }
    });
  };

  return (
    <div
      ref={wrapperRef}
      className="relative w-full max-w-md"
      role="search"
    >
      <label className="sr-only" htmlFor="adwaiypedia-search">
        Search Adwaiypedia
      </label>
      <div className="relative">
        <SearchIcon className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
        <input
          ref={inputRef}
          id="adwaiypedia-search"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => query && setOpen(true)}
          onKeyDown={(e) => {
            if (!open || matches.length === 0) {
              if (e.key === "Enter" && query) {
                e.preventDefault();
                if (matches[0]) choose(matches[0]);
              }
              return;
            }
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActiveIdx((i) => Math.min(i + 1, matches.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIdx((i) => Math.max(i - 1, 0));
            } else if (e.key === "Enter") {
              e.preventDefault();
              const picked = matches[activeIdx];
              if (picked) choose(picked);
            }
          }}
          placeholder="Search Adwaiypedia"
          autoComplete="off"
          spellCheck={false}
          className={cn(
            "w-full pl-8 pr-3 py-1.5 text-sm",
            "bg-page text-ink",
            "border border-border rounded-sm",
            "placeholder:text-muted",
            "focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent",
          )}
        />
      </div>
      {open && query && matches.length > 0 && (
        <ul
          role="listbox"
          className={cn(
            "absolute z-30 left-0 right-0 mt-1",
            "bg-page border border-border shadow-md",
            "max-h-80 overflow-auto",
          )}
        >
          {matches.map((m, i) => (
            <li key={`${m.group}-${m.label}`}>
              <button
                type="button"
                role="option"
                aria-selected={i === activeIdx}
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => choose(m)}
                className={cn(
                  "w-full text-left px-3 py-1.5",
                  "text-sm flex items-baseline gap-2",
                  i === activeIdx
                    ? "bg-panel-2 text-ink"
                    : "bg-page text-ink hover:bg-panel",
                )}
              >
                <span className="text-link">{m.label}</span>
                <span className="ml-auto text-[11px] uppercase tracking-wider text-muted">
                  {m.group}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && query && matches.length === 0 && (
        <div
          className={cn(
            "absolute z-30 left-0 right-0 mt-1",
            "bg-page border border-border px-3 py-2 text-sm text-muted",
          )}
        >
          Containing... {`"${query}"`} returned no matches.
        </div>
      )}
    </div>
  );
}
