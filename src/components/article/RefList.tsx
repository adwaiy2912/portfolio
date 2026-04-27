import { references } from "@/content/references";

export function RefList() {
  return (
    <ol className="ref-list">
      {references.map((ref, i) => (
        <li key={ref.id} id={`cite_note-${ref.id}`}>
          <a
            href={`#cite_ref-${ref.id}-${i + 1}`}
            className="cite-back mr-1"
            aria-label={`Jump up to citation ${i + 1}`}
            title="Jump up"
          >
            ^
          </a>{" "}
          <span>{ref.citation}</span>
        </li>
      ))}
    </ol>
  );
}
