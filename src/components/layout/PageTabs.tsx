import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "@/content/profile";
import { cn } from "@/utils/cn";
import type { Tab } from "@/hooks/useTab";

type Props = {
  tab: Tab;
  setTab: (next: Tab) => void;
};

export function PageTabs({ tab, setTab }: Props) {
  return (
    <div
      className={cn(
        "tab-bar sticky top-[57px] z-10",
        "max-w-[1400px] mx-auto",
      )}
    >
      <div className="px-3 md:px-5 flex items-end justify-between gap-3 overflow-x-auto">
        <nav aria-label="Page tabs" className="flex items-end pt-1.5">
          <button
            type="button"
            onClick={() => setTab("article")}
            aria-current={tab === "article" ? "page" : undefined}
            className={cn("tab", tab === "article" && "is-active")}
          >
            Article
          </button>
          <button
            type="button"
            onClick={() => setTab("talk")}
            aria-current={tab === "talk" ? "page" : undefined}
            className={cn("tab", tab === "talk" && "is-active")}
          >
            Talk
          </button>
        </nav>

        <nav
          aria-label="Page actions"
          className="flex items-end pt-1.5 text-xs"
        >
          <span className="px-2 py-1.5 text-ink font-semibold cursor-default">
            Read
          </span>
          <ExternalLink
            href={profile.social.sourceRepo}
            noIcon
            className="px-2 py-1.5 text-link hover:underline"
          >
            View source
          </ExternalLink>
          <ExternalLink
            href={`${profile.social.sourceRepo}/commits/main`}
            noIcon
            className="px-2 py-1.5 text-link hover:underline hidden sm:inline"
          >
            View history
          </ExternalLink>
        </nav>
      </div>
    </div>
  );
}
