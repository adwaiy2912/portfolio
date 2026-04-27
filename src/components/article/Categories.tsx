import { profile } from "@/content/profile";
import { cn } from "@/utils/cn";

export function Categories() {
  return (
    <div className={cn("categories", "mt-8")}>
      <span className="font-semibold text-ink mr-2">Categories:</span>
      <ul className="inline-flex flex-wrap gap-x-1 gap-y-1">
        {profile.categories.map((cat, i) => (
          <li key={cat} className="inline">
            <a
              href="#"
              className="text-link hover:underline"
              onClick={(e) => e.preventDefault()}
              title={`Category: ${cat}`}
            >
              {cat}
            </a>
            {i < profile.categories.length - 1 && (
              <span className="text-muted" aria-hidden>
                {" "}
                |{" "}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
