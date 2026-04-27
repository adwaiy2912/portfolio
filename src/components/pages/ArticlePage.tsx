import { Section } from "@/components/article/Section";
import { Infobox } from "@/components/article/Infobox";
import { Cite } from "@/components/article/Cite";
import { RefList } from "@/components/article/RefList";
import { Categories } from "@/components/article/Categories";
import { PageTitle } from "@/components/article/PageTitle";
import { Hatnote } from "@/components/article/Hatnote";
import { Pill } from "@/components/ui/Pill";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MobileTOC } from "@/components/layout/LeftRailTOC";
import { profile, LeadParagraph } from "@/content/profile";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { projects, additionalRepos } from "@/content/projects";
import { skills } from "@/content/skills";
import { certifications } from "@/content/certifications";
import { activities } from "@/content/activities";
import { interests } from "@/content/interests";
import { family, schools, schoolActivities } from "@/content/earlyLife";
import type { LinkedName, SchoolEntry } from "@/content/types";
import { formatLongDate } from "@/utils/age";
import { joinAnd } from "@/utils/list";

const outdoor = interests.find((g) => g.label === "Outdoor sports")?.items ?? [];
const indoor = interests.find((g) => g.label === "Indoor sports")?.items ?? [];
const strategic = interests.find((g) => g.label === "Strategic games")?.items ?? [];

/**
 * Renders a {@link LinkedName} or {@link SchoolEntry} as an external link
 * when a URL is present, otherwise as plain text. Tolerates `undefined`
 * inputs that arise from `noUncheckedIndexedAccess`.
 */
function LinkedEntity({
  entry,
}: {
  entry: LinkedName | SchoolEntry | undefined;
}) {
  if (!entry) return null;
  return entry.url ? (
    <ExternalLink href={entry.url}>{entry.name}</ExternalLink>
  ) : (
    <>{entry.name}</>
  );
}

export function ArticlePage() {
  return (
    <article
      id="main"
      className="min-w-0 max-w-article"
      aria-labelledby="page-title"
    >
      <PageTitle />
      <hr className="wiki-divider" />

      <Hatnote>
        Looking for the source code or wanting to leave a comment? See the{" "}
        <a href="?tab=talk">Talk page</a> or the{" "}
        <ExternalLink href={profile.social.sourceRepo}>
          GitHub repository
        </ExternalLink>
        .
      </Hatnote>

      <MobileTOC />

      <Infobox />

      <LeadParagraph />

      <Section
        id="early-life-and-background"
        title="Early life and background"
        editPath="src/content/earlyLife.ts"
      >
        <p>
          Adwaiy Singh was born on {formatLongDate(family.birthDate)} in{" "}
          {family.birthPlaceUrl ? (
            <ExternalLink href={family.birthPlaceUrl}>
              {family.birthPlace}
            </ExternalLink>
          ) : (
            family.birthPlace
          )}
          , while his parents&nbsp;&mdash;{" "}
          <LinkedEntity entry={family.parents[0]} /> and{" "}
          <LinkedEntity entry={family.parents[1]} />, both academics with
          doctoral degrees&nbsp;&mdash; were studying abroad. The family's
          roots are in {family.hometown}, and Adwaiy is the {family.siblings}.
          <Cite id="personal" />
        </p>
        <p>
          Adwaiy spent his early childhood in Ahmedabad, where he attended{" "}
          <LinkedEntity entry={schools[0]} /> until the fourth standard. He
          subsequently moved to Jaipur and continued his schooling at{" "}
          <LinkedEntity entry={schools[1]} /> from the fourth through the tenth
          standard, before returning to Ahmedabad for his senior secondary
          education at <LinkedEntity entry={schools[2]} />, completing the
          eleventh and twelfth standards during the COVID-19 pandemic.
          <Cite id="personal" />
        </p>
        <p>
          Throughout his school years Adwaiy was active in extracurriculars,
          playing {joinAnd(schoolActivities.slice(0, -1))} and participating at {schoolActivities[schoolActivities.length - 1]}.
        </p>
      </Section>

      <Section
        id="education"
        title="Education"
        editPath="src/content/education.ts"
      >
        <p>
          Adwaiy enrolled at the{" "}
          <ExternalLink href="https://manipal.edu/mit.html" noIcon>
            Manipal Institute of Technology
          </ExternalLink>
          <Cite id="mit" /> in August 2022 to read for a Bachelor of Technology
          in Data Science and Engineering.<Cite id="resume" /> His curriculum
          has covered{" "}
          {education[0]?.coursework
            ? joinAnd(education[0].coursework.map((c) => c.toLowerCase()))
            : ""}
          .
        </p>
      </Section>

      <Section
        id="career"
        title="Career"
        editPath="src/content/experience.tsx"
      >
        <p>
          Adwaiy has held three software-engineering internships&nbsp;&mdash;
          two at{" "}
          <ExternalLink href="https://www.cisco.com" noIcon>
            Cisco Systems
          </ExternalLink>{" "}
          and one at Opalina Technologies&nbsp;&mdash; spanning systems
          modernisation, web-application security and backend infrastructure.
          <Cite id="resume" />
        </p>
        {experience.map((e, idx) => (
          <div
            key={`${e.employer}-${e.period}`}
            className="mt-5 border-l-2 border-border-light pl-4 ml-1"
          >
            <h3 id={`career-${idx}`} className="!border-0 mt-0">
              {e.role}, {e.employer}
              {e.citationId && <Cite id={e.citationId} />}
            </h3>
            <p className="text-muted text-sm mt-0">{e.period}</p>
            {e.body}
          </div>
        ))}
      </Section>

      <Section
        id="selected-works"
        title="Selected works"
        editPath="src/content/projects.tsx"
      >
        <p>
          Adwaiy's most-cited projects are full-stack web platforms backed by
          machine-learning pipelines, alongside one applied-deep-learning
          research project on tiny-object detection.
        </p>
        <div className="grid gap-5 mt-4">
          {projects.map((p) => (
            <div
              key={p.name}
              className="border border-border-light bg-panel/40 p-4"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3
                  id={`project-${p.name.replace(/\s+/g, "-").toLowerCase()}`}
                  className="!border-0 mt-0"
                >
                  {p.repo ? (
                    <ExternalLink href={p.repo} noIcon>
                      {p.name}
                    </ExternalLink>
                  ) : (
                    p.name
                  )}
                  {p.citationId && <Cite id={p.citationId} />}
                </h3>
                <span className="text-muted text-sm">{p.period}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {p.stack.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
              <div className="mt-2">{p.body}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills" editPath="src/content/skills.ts">
        <p>
          Adwaiy's documented technical proficiencies span programming
          languages, infrastructure platforms and application frameworks.
          <Cite id="resume" />
        </p>
        <div className="space-y-4 mt-3">
          <div>
            <h3 id="skills-languages" className="!border-0 mt-0">
              Programming languages
            </h3>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {skills.languages.map((l) => (
                <Pill key={l}>{l}</Pill>
              ))}
            </div>
          </div>
          <div>
            <h3 id="skills-technologies" className="!border-0">
              Technologies and platforms
            </h3>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {skills.technologies.map((l) => (
                <Pill key={l}>{l}</Pill>
              ))}
            </div>
          </div>
          <div>
            <h3 id="skills-frameworks" className="!border-0">
              Frameworks and tools
            </h3>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {skills.frameworks.map((l) => (
                <Pill key={l}>{l}</Pill>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="activities-and-leadership"
        title="Activities and leadership"
        editPath="src/content/activities.tsx"
      >
        <p>
          At the Manipal Institute of Technology, Adwaiy has held managing-
          and core-committee positions in three student organisations.
          <Cite id="personal" />
        </p>
        {activities.map((a, idx) => (
          <div
            key={`${a.organization}-${a.period}`}
            className="mt-5 border-l-2 border-border-light pl-4 ml-1"
          >
            <h3 id={`activity-${idx}`} className="!border-0 mt-0">
              {a.role}, {a.organization}
              {a.citationId && <Cite id={a.citationId} />}
            </h3>
            <p className="text-muted text-sm mt-0">{a.period}</p>
            {a.body}
          </div>
        ))}
      </Section>

      <Section
        id="personal-interests"
        title="Personal interests"
        editPath="src/content/interests.ts"
      >
        <p>
          Outside academic and professional work, Adwaiy maintains active
          interests in outdoor sports&nbsp;&mdash; {joinAnd(outdoor)}
          &nbsp;&mdash; alongside indoor pursuits including{" "}
          {joinAnd(indoor)}. He plays strategic games such as{" "}
          {joinAnd(strategic)}, and continues his school-era engagement with
          public speaking and global affairs through participation in Model
          United Nations conferences.<Cite id="personal" />
        </p>
      </Section>

      <Section
        id="awards-and-certifications"
        title="Awards and certifications"
        editPath="src/content/certifications.ts"
      >
        <p>
          Adwaiy has completed continuing-education certificates in cloud
          computing, front-end web development and computer-science
          fundamentals through{" "}
          {joinAnd(
            Array.from(new Set(certifications.map((c) => c.issuer))),
          )}
          .<Cite id="resume" />
        </p>
        <ul className="list-disc mt-2">
          {certifications.map((c) => (
            <li key={`${c.topic}-${c.issuer}`}>
              <strong>{c.topic}</strong> &mdash; {c.issuer}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="online-presence"
        title="Online presence"
        editPath="src/content/profile.tsx"
      >
        <p>
          Adwaiy's public technical presence is concentrated on{" "}
          <ExternalLink href={profile.social.github} noIcon>
            GitHub
          </ExternalLink>
          , where, as of April 2026, twenty-two repositories are public,
          spanning machine-learning research notebooks, full-stack applications
          and Java DSA practice.<Cite id="github" /> A legacy single-page
          portfolio remains available on GitHub Pages.<Cite id="portfolio" />
        </p>
        <ul className="list-none p-0 space-y-1.5">
          <li>
            <strong>GitHub:</strong>{" "}
            <ExternalLink href={profile.social.github}>
              github.com/{profile.social.githubHandle}
            </ExternalLink>
          </li>
          <li>
            <strong>LinkedIn:</strong>{" "}
            <ExternalLink href={profile.social.linkedin}>
              linkedin.com/in/{profile.social.linkedinHandle}
            </ExternalLink>
            <Cite id="linkedin" />
          </li>
          <li>
            <strong>Legacy portfolio:</strong>{" "}
            <ExternalLink href={profile.social.legacySite}>
              {profile.social.legacySite.replace(/^https?:\/\//, "")}
            </ExternalLink>
          </li>
          <li>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${profile.social.email}`} className="break-all">
              {profile.social.email}
            </a>
          </li>
        </ul>
      </Section>

      <Section
        id="see-also"
        title="See also"
        editPath="src/content/projects.tsx"
      >
        <p>
          Selected additional repositories from Adwaiy's{" "}
          <ExternalLink href={profile.social.github} noIcon>
            GitHub profile
          </ExternalLink>
          :
        </p>
        <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1 mt-2">
          {additionalRepos.map((r) => (
            <li key={r.url} className="leading-snug">
              <ExternalLink href={r.url} noIcon className="font-semibold">
                {r.name}
              </ExternalLink>
              <span className="text-muted text-xs ml-1.5">({r.language})</span>
              <span className="block text-sm text-ink/90">{r.description}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="references"
        title="References"
        editPath="src/content/references.tsx"
      >
        <RefList />
      </Section>

      <Section id="external-links" title="External links">
        <ul className="list-disc">
          <li>
            <ExternalLink href={profile.social.github}>
              Adwaiy Singh on GitHub
            </ExternalLink>{" "}
            <span className="text-muted">&mdash; public repositories</span>
          </li>
          <li>
            <ExternalLink href={profile.social.linkedin}>
              Adwaiy Singh on LinkedIn
            </ExternalLink>{" "}
            <span className="text-muted">&mdash; professional profile</span>
          </li>
          <li>
            <ExternalLink href={profile.social.legacySite}>
              Earlier personal portfolio
            </ExternalLink>{" "}
            <span className="text-muted">&mdash; hosted on GitHub Pages</span>
          </li>
          <li>
            <ExternalLink href={profile.social.resumePdf} noIcon>
              Curriculum vitae (PDF)
            </ExternalLink>
          </li>
        </ul>
      </Section>

      <Categories />
    </article>
  );
}
