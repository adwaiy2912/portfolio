import type { Reference } from "./types";
import { ExternalLink } from "@/components/ui/ExternalLink";

const baseUrl = import.meta.env.BASE_URL;

/**
 * The single source of truth for citations. The order of this array
 * dictates the visible reference number in the article body.
 *
 * Each entry must remain factually grounded in the resume PDF or a
 * publicly verifiable URL - no invented sources.
 */
export const references: Reference[] = [
   {
      id: "resume",
      shortLabel: "Singh, Curriculum Vitae (2026)",
      citation: (
         <>
            Singh, Adwaiy. <em>Curriculum Vitae</em>.{" "}
            <ExternalLink href={`${baseUrl}Adwaiy_Singh_Resume.pdf`} noIcon>
               Adwaiy_Singh_Resume.pdf
            </ExternalLink>
            . 2026.
         </>
      ),
   },
   {
      id: "personal",
      shortLabel: "Singh, personal statement (2026)",
      citation: (
         <>
            Singh, Adwaiy. <em>Personal statement</em>. 2026. (Self-disclosed
            biographical details, including birth, family background, schooling
            and student-organisation involvement.)
         </>
      ),
   },
   {
      id: "github",
      shortLabel: "adwaiy2912 on GitHub",
      citation: (
         <>
            <ExternalLink href="https://github.com/adwaiy2912">
               "adwaiy2912"
            </ExternalLink>
            . <em>GitHub</em>. Retrieved 26 April 2026.
         </>
      ),
   },
   {
      id: "linkedin",
      shortLabel: "Adwaiy Singh on LinkedIn",
      citation: (
         <>
            <ExternalLink href="https://www.linkedin.com/in/adwaiy-singh/">
               "Adwaiy Singh"
            </ExternalLink>
            . <em>LinkedIn</em>.
         </>
      ),
   },
   {
      id: "portfolio",
      shortLabel: "adwaiy2912.github.io/portfolio",
      citation: (
         <>
            <ExternalLink href="https://adwaiy2912.github.io/portfolio/">
               "Adwaiy Singh - Personal portfolio"
            </ExternalLink>
            . <em>adwaiy2912.github.io</em>.
         </>
      ),
   },
   {
      id: "cisco",
      shortLabel: "Cisco Systems",
      citation: (
         <>
            <ExternalLink href="https://www.cisco.com">
               "Cisco Systems"
            </ExternalLink>
            . <em>cisco.com</em>.
         </>
      ),
   },
   {
      id: "opalina",
      shortLabel: "Opalina Technologies",
      citation: (
         <>"Opalina Technologies", reported employer, June – July 2024.</>
      ),
   },
   {
      id: "mit",
      shortLabel: "Manipal Institute of Technology",
      citation: (
         <>
            <ExternalLink href="https://manipal.edu/mit.html">
               "Manipal Institute of Technology"
            </ExternalLink>
            . <em>manipal.edu</em>.
         </>
      ),
   },
   {
      id: "dps",
      shortLabel: "Delhi Public School - Bopal",
      citation: (
         <>
            <ExternalLink href="https://dpsbopal-ahd.edu.in/">
               "Delhi Public School - Bopal, Ahmedabad"
            </ExternalLink>
            , senior secondary school of record, 2021 – 2022.
         </>
      ),
   },
   {
      id: "greentech-repo",
      shortLabel: "Green-Tech-Inventory-Assistant repo",
      citation: (
         <>
            <ExternalLink href="https://github.com/adwaiy2912/Green-Tech-Inventory-Assistant">
               "Green-Tech-Inventory-Assistant"
            </ExternalLink>
            . <em>GitHub</em>.
         </>
      ),
   },
   {
      id: "digit-repo",
      shortLabel: "Handwritten-Digit-Recognition repo",
      citation: (
         <>
            <ExternalLink href="https://github.com/adwaiy2912/Handwritten-Digit-Recognition">
               "Handwritten-Digit-Recognition"
            </ExternalLink>
            . <em>GitHub</em>.
         </>
      ),
   },
];

/**
 * Returns the 1-based citation number for an id, or `null` if unknown.
 * Used by the inline `<Cite />` superscript component.
 */
export function refIndex(id: string): number | null {
   const i = references.findIndex((r) => r.id === id);
   return i === -1 ? null : i + 1;
}
