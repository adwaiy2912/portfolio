import type { TocEntry } from "./types";

/**
 * The article's section anchors. Order here drives:
 *   - the visible TOC sidebar
 *   - the scroll-spy active item
 *   - the search index entry order
 *
 * Keep ids URL-safe and stable; renaming an id breaks anyone who linked
 * to that anchor externally.
 */
export const tocEntries: TocEntry[] = [
  { id: "early-life-and-background", label: "Early life and background", level: 2 },
  { id: "education", label: "Education", level: 2 },
  { id: "career", label: "Career", level: 2 },
  { id: "selected-works", label: "Selected works", level: 2 },
  { id: "skills", label: "Skills", level: 2 },
  { id: "activities-and-leadership", label: "Activities and leadership", level: 2 },
  { id: "personal-interests", label: "Personal interests", level: 2 },
  { id: "awards-and-certifications", label: "Awards and certifications", level: 2 },
  { id: "online-presence", label: "Online presence", level: 2 },
  { id: "see-also", label: "See also", level: 2 },
  { id: "references", label: "References", level: 2 },
  { id: "external-links", label: "External links", level: 2 },
];
