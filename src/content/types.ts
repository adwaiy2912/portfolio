import type { ReactNode } from "react";

export type CiteId = string;

export type Reference = {
  id: CiteId;
  shortLabel: string;
  citation: ReactNode;
};

export type InfoboxRow = {
  label: string;
  value: ReactNode;
};

export type InfoboxBlock =
  | { kind: "header"; text: string }
  | { kind: "rows"; rows: InfoboxRow[] }
  | { kind: "portrait"; src: string; alt: string; caption?: string };

export type ExperienceEntry = {
  employer: string;
  role: string;
  period: string;
  citationId?: CiteId;
  /** Encyclopedic-prose narrative; one or more <p> elements expected. */
  body: ReactNode;
};

export type EducationEntry = {
  institution: string;
  degree: string;
  period: string;
  /**
   * Coursework remains as a structured list because it is rendered as
   * an inline comma-separated sentence rather than a bullet list.
   */
  coursework?: string[];
  citationId?: CiteId;
};

export type ProjectEntry = {
  name: string;
  period: string;
  stack: string[];
  body: ReactNode;
  repo?: string;
  citationId?: CiteId;
};

export type RepoEntry = {
  name: string;
  description: string;
  url: string;
  language: string;
};

export type CertificationEntry = {
  topic: string;
  issuer: string;
};

export type ActivityEntry = {
  organization: string;
  role: string;
  period: string;
  citationId?: CiteId;
  body: ReactNode;
};

/**
 * A label paired with an optional outbound URL. Used for biographical
 * entities (places, people, schools) where we want the article body and
 * infobox to render an external link to a canonical reference page.
 */
export type LinkedName = {
  name: string;
  url?: string;
};

export type SchoolEntry = {
  name: string;
  /** Canonical school website, when known. */
  url?: string;
  city: string;
  period: string;
  note?: string;
};

export type FamilyInfo = {
  birthDate: string; // ISO 8601 (YYYY-MM-DD)
  birthPlace: string;
  /** Wikipedia (or equivalent) link for the place of birth. */
  birthPlaceUrl?: string;
  nationality: string;
  residence: string;
  hometown: string;
  parents: LinkedName[];
  siblings?: string;
};

export type InterestGroup = {
  label: string;
  items: string[];
};

export type TocEntry = {
  id: string;
  label: string;
  level: 2 | 3;
};

export type ThreadReply = {
  author: string;
  initials: string;
  timestamp: string;
  body: ReactNode;
};

export type TalkThread = {
  id: string;
  heading: string;
  body: ReactNode;
  replies?: ThreadReply[];
};
