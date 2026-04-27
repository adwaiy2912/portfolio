import { useState } from "react";
import { profile } from "@/content/profile";
import { SearchBox } from "./SearchBox";
import { ThemeMenu } from "./ThemeMenu";
import {
   DownloadIcon,
   GithubIcon,
   LinkedinIcon,
   MenuIcon,
   CloseIcon,
} from "./Icons";
import { cn } from "@/utils/cn";

type Props = {
   onLogoClick?: () => void;
};

export function WikiHeader({ onLogoClick }: Props) {
   const [mobileOpen, setMobileOpen] = useState(false);

   return (
      <header
         className={cn(
            "sticky top-0 z-20 bg-page",
            "border-b border-border shadow-topbar",
         )}
      >
         <div className="max-w-[1400px] mx-auto px-3 md:px-5 py-2 flex items-center gap-2 md:gap-4">
            <button
               type="button"
               onClick={() => setMobileOpen((v) => !v)}
               className={cn(
                  "lg:hidden inline-flex items-center justify-center",
                  "w-9 h-9 rounded-sm border border-transparent",
                  "hover:bg-panel-2 hover:border-border-light",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
               )}
               aria-label={mobileOpen ? "Close menu" : "Open menu"}
               aria-expanded={mobileOpen}
            >
               {mobileOpen ? (
                  <CloseIcon className="w-5 h-5" />
               ) : (
                  <MenuIcon className="w-5 h-5" />
               )}
            </button>

            <a
               href="?"
               onClick={(e) => {
                  e.preventDefault();
                  onLogoClick?.();
               }}
               className="flex items-center gap-2 shrink-0 no-underline hover:no-underline"
            >
               <img
                  src={`${import.meta.env.BASE_URL}logo.png`}
                  alt=""
                  width={36}
                  height={36}
                  className="block"
                  decoding="async"
               />
               <span className="hidden sm:flex flex-col leading-none">
                  <span className="font-serif text-lg text-ink">
                     Adwaiypedia
                  </span>
                  <span className="text-[11px] text-muted italic">
                     The free portfolio
                  </span>
               </span>
            </a>

            <div className="flex-1 flex justify-center">
               <SearchBox />
            </div>

            <nav
               aria-label="User tools"
               className="hidden md:flex items-center gap-1"
            >
               <a
                  href={profile.social.resumePdf}
                  download
                  className={cn(
                     "inline-flex items-center gap-1 px-2 py-1.5",
                     "text-link text-sm rounded-sm",
                     "hover:bg-panel-2",
                  )}
                  title="Download résumé"
               >
                  <DownloadIcon className="w-4 h-4" />
                  <span>Résumé</span>
               </a>
               <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                     "inline-flex items-center gap-1 px-2 py-1.5",
                     "text-link text-sm rounded-sm",
                     "hover:bg-panel-2",
                  )}
                  title="GitHub profile"
               >
                  <GithubIcon className="w-4 h-4" />
                  <span className="hidden lg:inline">GitHub</span>
               </a>
               <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                     "inline-flex items-center gap-1 px-2 py-1.5",
                     "text-link text-sm rounded-sm",
                     "hover:bg-panel-2",
                  )}
                  title="LinkedIn profile"
               >
                  <LinkedinIcon className="w-4 h-4" />
                  <span className="hidden lg:inline">LinkedIn</span>
               </a>
               <span className="mx-1 h-5 w-px bg-border-light" aria-hidden />
               <ThemeMenu />
            </nav>

            <div className="md:hidden ml-auto flex items-center">
               <ThemeMenu />
            </div>
         </div>

         {mobileOpen && (
            <div
               className={cn(
                  "lg:hidden border-t border-border-light bg-panel",
                  "px-3 py-3 flex flex-col gap-1 text-sm",
               )}
            >
               <a
                  href={profile.social.resumePdf}
                  download
                  className="px-2 py-1.5 text-link rounded-sm hover:bg-panel-2 inline-flex items-center gap-2"
               >
                  <DownloadIcon className="w-4 h-4" /> Résumé (PDF)
               </a>
               <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1.5 text-link rounded-sm hover:bg-panel-2 inline-flex items-center gap-2"
               >
                  <GithubIcon className="w-4 h-4" /> GitHub - @adwaiy2912
               </a>
               <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1.5 text-link rounded-sm hover:bg-panel-2 inline-flex items-center gap-2"
               >
                  <LinkedinIcon className="w-4 h-4" /> LinkedIn
               </a>
            </div>
         )}
      </header>
   );
}
