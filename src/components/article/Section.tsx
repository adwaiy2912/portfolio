import type { ReactNode } from "react";
import { profile } from "@/content/profile";

type Props = {
  id: string;
  title: string;
  level?: 2 | 3;
  /** Path within the source repo this section's content is authored in. */
  editPath?: string;
  children: ReactNode;
};

export function Section({ id, title, level = 2, editPath, children }: Props) {
  const Heading = (level === 2 ? "h2" : "h3") as "h2" | "h3";
  const editUrl = editPath
    ? `${profile.social.sourceRepo}/edit/main/${editPath}`
    : null;
  return (
    <section aria-labelledby={id} className="scroll-mt-32">
      <Heading id={id} className="scroll-mt-32">
        <span>{title}</span>
        {editUrl && (
          <a
            href={editUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="edit-link"
            title={`Edit section: ${title}`}
            aria-label={`Edit section: ${title}`}
          >
            [edit]
          </a>
        )}
      </Heading>
      <div className="mt-1">{children}</div>
    </section>
  );
}
