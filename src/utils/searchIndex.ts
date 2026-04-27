import { tocEntries } from "@/content/toc";
import { projects, additionalRepos } from "@/content/projects";
import { experience } from "@/content/experience";
import { activities } from "@/content/activities";

export type SearchItem = {
  label: string;
  href: string;
  group: "Section" | "Project" | "Repository" | "Experience" | "Activity";
};

/**
 * Aggregates section headings, projects, repositories, experience and
 * student-organisation entries into a single typeahead-friendly list.
 * All hrefs are in-page anchors.
 */
export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  for (const t of tocEntries) {
    items.push({ group: "Section", label: t.label, href: `#${t.id}` });
  }
  for (const p of projects) {
    items.push({
      group: "Project",
      label: p.name,
      href: "#selected-works",
    });
  }
  for (const r of additionalRepos) {
    items.push({ group: "Repository", label: r.name, href: "#see-also" });
  }
  for (const e of experience) {
    items.push({
      group: "Experience",
      label: `${e.role} - ${e.employer} (${e.period.replace(/–.*/, "").trim()})`,
      href: "#career",
    });
  }
  for (const a of activities) {
    items.push({
      group: "Activity",
      label: `${a.role} - ${a.organization}`,
      href: "#activities-and-leadership",
    });
  }

  return items;
}

export function fuzzyMatch(query: string, items: SearchItem[]): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/);
  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of items) {
    const hay = item.label.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      const idx = hay.indexOf(tok);
      if (idx === -1) {
        score = -1;
        break;
      }
      score += idx === 0 ? 3 : 1;
    }
    if (score >= 0) scored.push({ item, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 8).map((s) => s.item);
}
