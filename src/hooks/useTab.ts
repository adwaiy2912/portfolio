import { useCallback, useEffect, useState } from "react";

export type Tab = "article" | "talk";

function readTabFromUrl(): Tab {
  if (typeof window === "undefined") return "article";
  const params = new URLSearchParams(window.location.search);
  return params.get("tab") === "talk" ? "talk" : "article";
}

/**
 * useTab - single source of truth for the Article / Talk tab selection.
 * Backed by the `?tab=talk` query string so anchors (`#career`) remain
 * available for in-page navigation.
 */
export function useTab() {
  const [tab, setTabState] = useState<Tab>(() => readTabFromUrl());

  const setTab = useCallback((next: Tab) => {
    const url = new URL(window.location.href);
    if (next === "talk") {
      url.searchParams.set("tab", "talk");
    } else {
      url.searchParams.delete("tab");
    }
    url.hash = "";
    window.history.pushState({}, "", url);
    setTabState(next);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const onPop = () => setTabState(readTabFromUrl());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return { tab, setTab };
}
