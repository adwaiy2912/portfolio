import { profile } from "@/content/profile";
import { ExternalLink } from "@/components/ui/ExternalLink";

const FOOTER_LINKS: { label: string; href: string; external?: boolean }[] = [
  { label: "About Adwaiypedia", href: "#online-presence" },
  { label: "Disclaimers", href: "#references" },
  { label: "Contact", href: "?tab=talk" },
  {
    label: "Source code",
    href: profile.social.sourceRepo,
    external: true,
  },
];

const LAST_EDITED = "26 April 2026, 11:29 IST";

export function Footer() {
  return (
    <footer className="border-t border-border bg-panel mt-12">
      <div className="max-w-[1400px] mx-auto px-3 md:px-5 py-6 text-xs text-muted space-y-3">
        <p>
          This page was last edited on{" "}
          <strong className="text-ink font-normal">{LAST_EDITED}</strong>.
        </p>
        <p>
          Content is structured in the spirit of a{" "}
          <ExternalLink href="https://en.wikipedia.org/wiki/Wikipedia:Manual_of_Style/Biography">
            Wikipedia biography article
          </ExternalLink>{" "}
          but is unaffiliated with the Wikimedia Foundation. All factual claims
          are sourced from the curriculum vitae and public GitHub profile linked
          in the references.
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {FOOTER_LINKS.map((l) =>
            l.external ? (
              <li key={l.label}>
                <ExternalLink href={l.href}>{l.label}</ExternalLink>
              </li>
            ) : (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ),
          )}
        </ul>
        <p className="text-[11px]">
          © {new Date().getFullYear()} Adwaiy Singh. Built with React, Vite and
          Tailwind CSS in the Wikipedia (Vector 2022) skin.
        </p>
      </div>
    </footer>
  );
}
