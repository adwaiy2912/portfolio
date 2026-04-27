import type { ActivityEntry } from "./types";
import { ExternalLink } from "@/components/ui/ExternalLink";

/**
 * Student-organisation roles and extracurricular leadership during the MIT
 * Manipal years. Rendered as prose paragraphs rather than résumé bullets.
 */
export const activities: ActivityEntry[] = [
  {
    organization: "TechTatva",
    role: "Core Committee Member",
    period: "2023 - 2024",
    citationId: "personal",
    body: (
      <p>
        Adwaiy joined the organising committee of TechTatva, MIT Manipal's
        annual technical festival, in 2023 and was promoted to the core
        committee for the 2024 edition, helping plan and execute events that
        drew over a thousand registrations and more than 250 participating
        teams.
      </p>
    ),
  },
  {
    organization: "IEEE Student Branch, Manipal",
    role: "Managing Committee Member",
    period: "2022 - 2025",
    citationId: "personal",
    body: (
      <p>
        From 2022 to 2025, Adwaiy served on the managing committee of the{" "}
        <ExternalLink href="https://www.manipal.edu/mit/mit-experience/student-welfare/technical-clubs/ieee.html">
          IEEE Student Branch
        </ExternalLink>{" "}
        at Manipal, where he organised Codathon &rsquo;23 (drawing more than
        140 registrations) and authored problems for coding and non-coding
        contests, including the cryptography-themed event D3CRYPT.
      </p>
    ),
  },
  {
    organization: "Astronomy Club, Manipal",
    role: "Managing Committee Member",
    period: "2023 – 2025",
    citationId: "personal",
    body: (
      <p>
        Concurrently between 2023 and 2025, Adwaiy was a managing-committee
        member of the institute's{" "}
        <ExternalLink href="https://www.manipal.edu/mit/mit-experience/student-welfare/technical-clubs/Astronomy_Club.html">
          Astronomy Club
        </ExternalLink>
        , where he produced promotional content and social-media creatives for
        club programming.
      </p>
    ),
  },
];
