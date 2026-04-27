import { useMemo } from "react";
import { tocEntries } from "@/content/toc";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { cn } from "@/utils/cn";

export function LeftRailTOC() {
  const ids = useMemo(() => tocEntries.map((t) => t.id), []);
  const active = useScrollSpy(ids);

  return (
    <aside
      aria-label="Table of contents"
      className={cn(
        "hidden lg:block",
        "w-60 shrink-0",
      )}
    >
      <div className="sticky top-[120px] max-h-[calc(100vh-140px)] overflow-y-auto pr-2">
        <nav className="toc">
          <div className="toc-title">Contents</div>
          <ol className="space-y-0.5 list-none p-0">
            {tocEntries.map((entry, idx) => (
              <li key={entry.id}>
                <a
                  href={`#${entry.id}`}
                  className={cn(
                    "toc-link",
                    active === entry.id && "is-active",
                    entry.level === 3 && "pl-5",
                  )}
                >
                  <span className="text-muted mr-1.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{entry.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </aside>
  );
}

/**
 * Mobile-only collapsed TOC rendered inline at the top of the article.
 */
export function MobileTOC() {
  return (
    <details
      className={cn(
        "lg:hidden mb-3 toc",
      )}
    >
      <summary className="cursor-pointer list-none flex items-center justify-between">
        <span className="toc-title m-0">Contents</span>
        <span className="text-muted text-xs">[show / hide]</span>
      </summary>
      <ol className="mt-2 space-y-0.5 list-none p-0">
        {tocEntries.map((entry, idx) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={cn("toc-link", entry.level === 3 && "pl-5")}
            >
              <span className="text-muted mr-1.5 tabular-nums">
                {idx + 1}
              </span>
              <span>{entry.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
