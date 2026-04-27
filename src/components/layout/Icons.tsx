/**
 * Centralised icon imports.
 *
 * - Utility icons come from Lucide (`react-icons/lu`) so they share the
 *   same minimal-line aesthetic that fits a Wikipedia-style chrome.
 * - Brand icons (GitHub, LinkedIn) come from Font Awesome 6
 *   (`react-icons/fa6`). Simple Icons no longer ships LinkedIn (trademark
 *   constraint), so FA6 keeps both brand glyphs in a single, visually
 *   consistent style.
 *
 * Every export keeps its previous `*Icon` name so the rest of the
 * codebase needs no changes when the underlying library is swapped.
 */
import type { IconBaseProps } from "react-icons";
import {
  LuChevronDown,
  LuDownload,
  LuMenu,
  LuMonitor,
  LuMoon,
  LuSearch,
  LuSun,
  LuX,
} from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const baseDefaults = {
  "aria-hidden": true,
} as const;

export const SearchIcon = (props: IconBaseProps) => (
  <LuSearch {...baseDefaults} {...props} />
);
export const MenuIcon = (props: IconBaseProps) => (
  <LuMenu {...baseDefaults} {...props} />
);
export const SunIcon = (props: IconBaseProps) => (
  <LuSun {...baseDefaults} {...props} />
);
export const MoonIcon = (props: IconBaseProps) => (
  <LuMoon {...baseDefaults} {...props} />
);
export const AutoIcon = (props: IconBaseProps) => (
  <LuMonitor {...baseDefaults} {...props} />
);
export const GithubIcon = (props: IconBaseProps) => (
  <FaGithub {...baseDefaults} {...props} />
);
export const LinkedinIcon = (props: IconBaseProps) => (
  <FaLinkedin {...baseDefaults} {...props} />
);
export const DownloadIcon = (props: IconBaseProps) => (
  <LuDownload {...baseDefaults} {...props} />
);
export const ChevronDownIcon = (props: IconBaseProps) => (
  <LuChevronDown {...baseDefaults} {...props} />
);
export const CloseIcon = (props: IconBaseProps) => (
  <LuX {...baseDefaults} {...props} />
);
