import type { AnchorHTMLAttributes, ReactNode } from "react";

type ExternalLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  /**
   * If true, the small "leaving the wiki" arrow is suppressed.
   * Used when the icon would be visually noisy (e.g. inside infobox rows).
   */
  noIcon?: boolean;
};

export function ExternalLink({
  href,
  children,
  noIcon,
  className,
  ...rest
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-external={noIcon ? undefined : "true"}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}
