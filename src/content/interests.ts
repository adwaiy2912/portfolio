import type { InterestGroup } from "./types";

/**
 * Personal interests rendered inline as prose in the "Personal interests"
 * section. Grouped to allow categorical phrasing in the narrative.
 */
export const interests: InterestGroup[] = [
  {
    label: "Outdoor sports",
    items: ["football", "basketball", "volleyball", "running"],
  },
  {
    label: "Indoor sports",
    items: ["table tennis", "pool", "snooker", "foosball"],
  },
  {
    label: "Strategic games",
    items: ["chess", "Catan"],
  },
  {
    label: "Public speaking",
    items: ["Model United Nations conferences"],
  },
];
