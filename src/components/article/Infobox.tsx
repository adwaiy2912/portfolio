import { profile, infoboxBlocks } from "@/content/profile";
import { cn } from "@/utils/cn";

export function Infobox() {
  return (
    <aside
      aria-label={`Infobox for ${profile.pageTitle}`}
      className={cn(
        "infobox",
        "w-full md:w-64 md:max-w-[18rem]",
        "mb-4",
        "md:float-right md:ml-5 md:mb-3",
        "clear-right",
      )}
    >
      <div className="infobox-name">{profile.pageTitle}</div>
      {infoboxBlocks.map((block, i) => {
        const key = `${block.kind}-${i}`;
        if (block.kind === "portrait") {
          return (
            <figure
              key={key}
              className="p-3 border-b border-border-light text-center"
            >
              <img
                src={block.src}
                alt={block.alt}
                className="mx-auto block"
                width={200}
                height={232}
                loading="lazy"
              />
              {block.caption && (
                <figcaption className="text-[11px] italic text-muted mt-1">
                  {block.caption}
                </figcaption>
              )}
            </figure>
          );
        }
        if (block.kind === "header") {
          return (
            <div key={key} className="infobox-section">
              {block.text}
            </div>
          );
        }
        return (
          <div key={key}>
            {block.rows.map((row, ri) => (
              <div key={`${key}-${ri}`} className="infobox-row">
                <div className="infobox-label">{row.label}</div>
                <div className="infobox-value">{row.value}</div>
              </div>
            ))}
          </div>
        );
      })}
    </aside>
  );
}
