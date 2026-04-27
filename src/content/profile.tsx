import type { InfoboxBlock } from "./types";
import { Cite } from "@/components/article/Cite";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { computeAge, formatLongDate } from "@/utils/age";
import { family } from "./earlyLife";

const baseUrl = import.meta.env.BASE_URL;

export const profile = {
   fullName: "Adwaiy Singh",
   namespace: "Person",
   pageTitle: "Adwaiy Singh",
   tagline: "From Adwaiypedia, the free encyclopedia",
   alsoKnownAs: ["adwaiy2912"],
   social: {
      github: "https://github.com/adwaiy2912",
      githubHandle: "adwaiy2912",
      linkedin: "https://www.linkedin.com/in/adwaiy-singh/",
      linkedinHandle: "adwaiy-singh",
      email: "adwaiy.mitmpl2022@learner.manipal.edu",
      legacySite: "https://adwaiy2912.github.io/portfolio/",
      resumePdf: `${baseUrl}Adwaiy_Singh_Resume.pdf`,
      sourceRepo: "https://github.com/adwaiy2912/portfolio",
   },
   categories: [
      "2003 births",
      "Living people",
      "Indian software engineers",
      "Manipal Institute of Technology students",
      "Data science engineering students",
      "Web developers",
      "21st-century Indian engineers",
   ],
};

export const portrait = {
   src: `${baseUrl}photo.png`,
   alt: "Portrait placeholder for Adwaiy Singh",
   caption: "💻 Coding Enthusiast | 🌐 Web Developer | 🤖 Data Science",
};

/**
 * Lead paragraph - Wikipedia convention is no heading and citations inline.
 * Every factual claim is sourced; the new biographical material (birth date,
 * family, etc.) is cited to a self-disclosed personal statement.
 */
export function LeadParagraph() {
   return (
      <>
         <p>
            <strong>Adwaiy Singh</strong> (born{" "}
            {formatLongDate(family.birthDate)})<Cite id="personal" /> is an
            Indian software engineer and an undergraduate student of Data
            Science and Engineering at the{" "}
            <ExternalLink href="https://manipal.edu/mit.html" noIcon>
               Manipal Institute of Technology
            </ExternalLink>
            .<Cite id="resume" /> He works at the intersection of full-stack web
            development, applied machine learning and systems software, with
            internship experience at{" "}
            <ExternalLink href="https://www.cisco.com" noIcon>
               Cisco Systems
            </ExternalLink>
            <Cite id="cisco" /> and Opalina Technologies.
            <Cite id="opalina" />
         </p>
         <p>
            Singh maintains an active open-source presence on{" "}
            <ExternalLink href="https://github.com/adwaiy2912" noIcon>
               GitHub
            </ExternalLink>
            ,<Cite id="github" /> publishing repositories that span
            machine-learning research, full-stack web platforms and Java-based
            data structures and algorithms practice. At Manipal he has held
            managing-committee roles in the institute's{" "}
            <ExternalLink href="https://www.manipal.edu/mit/mit-experience/student-welfare/technical-clubs/ieee.html">
               IEEE Student Branch
            </ExternalLink>{" "}
            and{" "}
            <ExternalLink href="https://www.manipal.edu/mit/mit-experience/student-welfare/technical-clubs/acm.html">
               ACM Student Chapter
            </ExternalLink>
            , and contributed to the technical festival TechTatva and the{" "}
            <ExternalLink href="https://www.manipal.edu/mit/mit-experience/student-welfare/technical-clubs/Astronomy_Club.html">
               Astronomy Club
            </ExternalLink>
            .<Cite id="personal" />
         </p>
      </>
   );
}

/**
 * Right-floating infobox. The labels mirror the conventions of a Wikipedia
 * personal-biography infobox; values are sourced.
 */
export const infoboxBlocks: InfoboxBlock[] = [
   {
      kind: "portrait",
      src: portrait.src,
      alt: portrait.alt,
      caption: portrait.caption,
   },
   {
      kind: "rows",
      rows: [
         {
            label: "Born",
            value: (
               <>
                  {formatLongDate(family.birthDate)}{" "}
                  <span className="whitespace-nowrap">
                     (age {computeAge(family.birthDate)})
                  </span>
                  <br />
                  {family.birthPlaceUrl ? (
                     <ExternalLink href={family.birthPlaceUrl} noIcon>
                        {family.birthPlace}
                     </ExternalLink>
                  ) : (
                     family.birthPlace
                  )}
               </>
            ),
         },
         { label: "Nationality", value: family.nationality },
         { label: "Residence", value: family.residence },
         { label: "Hometown", value: family.hometown },
         {
            label: "Parents",
            value: (
               <>
                  {family.parents.map((p, i) => (
                     <span key={p.name}>
                        {i > 0 && " and "}
                        {p.url ? (
                           <ExternalLink href={p.url} noIcon>
                              {p.name}
                           </ExternalLink>
                        ) : (
                           p.name
                        )}
                     </span>
                  ))}
               </>
            ),
         },
      ],
   },
   { kind: "header", text: "Education" },
   {
      kind: "rows",
      rows: [
         {
            label: "Alma mater",
            value: (
               <ExternalLink href="https://manipal.edu/mit.html" noIcon>
                  Manipal Institute of Technology
               </ExternalLink>
            ),
         },
         { label: "Degree", value: "B.Tech, Data Science and Engineering" },
      ],
   },
   { kind: "header", text: "Career" },
   {
      kind: "rows",
      rows: [
         { label: "Occupation", value: "Technical Intern, Cisco Systems" },
         { label: "Years active", value: "2024 – present" },
         {
            label: "Known for",
            value: "Full-stack development, applied machine learning",
         },
      ],
   },
   { kind: "header", text: "Online presence" },
   {
      kind: "rows",
      rows: [
         {
            label: "GitHub",
            value: (
               <ExternalLink href="https://github.com/adwaiy2912" noIcon>
                  @adwaiy2912
               </ExternalLink>
            ),
         },
         {
            label: "LinkedIn",
            value: (
               <ExternalLink
                  href="https://www.linkedin.com/in/adwaiy-singh/"
                  noIcon
               >
                  in/adwaiy-singh
               </ExternalLink>
            ),
         },
         {
            label: "Website",
            value: (
               <ExternalLink
                  href="https://adwaiy2912.github.io/portfolio/"
                  noIcon
               >
                  portfolio
               </ExternalLink>
            ),
         },
         {
            label: "Email",
            value: (
               <a href={`mailto:${profile.social.email}`} className="break-all">
                  {profile.social.email}
               </a>
            ),
         },
      ],
   },
];
