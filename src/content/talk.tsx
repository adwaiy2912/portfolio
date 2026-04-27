import type { TalkThread } from "./types";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "./profile";

/**
 * Talk-page threads. The voice mimics Wikipedia talk-page contributors,
 * but the substance is genuine FAQ + contact information.
 */
export const talkThreads: TalkThread[] = [
  {
    id: "intro",
    heading: "Welcome",
    body: (
      <>
        <p>
          This is the <strong>talk page</strong> for discussing improvements to
          the <em>Adwaiy Singh</em> article. This is not a forum for general
          discussion of the subject, although Adwaiy is happy to be reached
          here.
        </p>
        <ul>
          <li>
            New comments should be posted to the bottom of the page; sign your
            posts with <code>~~~~</code>.
          </li>
          <li>
            For collaborations, internships or hiring questions, jump to{" "}
            <a href="#contact">§ Get in touch</a>.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "contact",
    heading: "Get in touch",
    body: (
      <>
        <p>
          The fastest path is email. The form below opens your default mail
          client with a pre-filled subject line - no message is sent through
          this site, no data is stored.
        </p>
      </>
    ),
    replies: [
      {
        author: "Editor (You)",
        initials: "E",
        timestamp: "(your turn)",
        body: (
          <em className="text-muted">
            Use the form below to draft a message. It opens a mailto: link to{" "}
            <a href={`mailto:${profile.social.email}`}>
              {profile.social.email}
            </a>
            .
          </em>
        ),
      },
    ],
  },
  {
    id: "faq",
    heading: "Frequently asked questions",
    body: (
      <>
        <ol className="list-decimal pl-6 space-y-3">
          <li>
            <strong>Are you available for full-time roles?</strong>
            <br />
            Adwaiy is currently a B.Tech undergraduate at Manipal Institute of
            Technology and is open to internship opportunities and post-graduation
            roles starting mid-2026.
          </li>
          <li>
            <strong>What kind of work are you most interested in?</strong>
            <br />
            Full-stack web platforms with a strong data-engineering or
            machine-learning component, and systems-software work in
            production-grade Go / Python / Java codebases.
          </li>
          <li>
            <strong>Where can I see your code?</strong>
            <br />
            On{" "}
            <ExternalLink href="https://github.com/adwaiy2912">
              GitHub
            </ExternalLink>{" "}
            - 22 public repositories across machine learning, full-stack
            applications, DSA practice and academic lab work.
          </li>
          <li>
            <strong>Can you share a CV?</strong>
            <br />
            Yes -{" "}
            <ExternalLink href={profile.social.resumePdf} noIcon>
              download the latest PDF
            </ExternalLink>
            .
          </li>
        </ol>
      </>
    ),
  },
  {
    id: "archives",
    heading: "Archives & external presence",
    body: (
      <>
        <ul className="list-disc pl-6">
          <li>
            <ExternalLink href="https://github.com/adwaiy2912">
              GitHub - adwaiy2912
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href="https://www.linkedin.com/in/adwaiy-singh/">
              LinkedIn - Adwaiy Singh
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href="https://adwaiy2912.github.io/portfolio/">
              Legacy portfolio (2024)
            </ExternalLink>
          </li>
        </ul>
      </>
    ),
  },
];
