import { refIndex } from "@/content/references";

type CiteProps = {
  id: string;
};

export function Cite({ id }: CiteProps) {
  const n = refIndex(id);
  if (n === null) {
    if (import.meta.env.DEV) {
      console.warn(`<Cite id="${id}" /> - unknown reference id`);
    }
    return null;
  }
  return (
    <sup className="cite-sup">
      <a
        href={`#cite_note-${id}`}
        id={`cite_ref-${id}-${n}`}
        className="cite"
        aria-label={`Citation ${n}`}
      >
        {n}
      </a>
    </sup>
  );
}
