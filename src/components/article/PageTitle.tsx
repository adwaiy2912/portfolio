import { profile } from "@/content/profile";

export function PageTitle() {
  return (
    <header className="pt-3">
      <div className="text-[12px] text-muted mb-0.5">{profile.namespace}</div>
      <h1 id="page-title" className="font-serif">
        {profile.pageTitle}
      </h1>
      <p className="italic text-muted text-[13px] mt-0.5">{profile.tagline}</p>
    </header>
  );
}

export function TalkTitle() {
  return (
    <header className="pt-3">
      <div className="text-[12px] text-muted mb-0.5">Talk:Person</div>
      <h1 id="page-title" className="font-serif">
        Talk: {profile.pageTitle}
      </h1>
      <p className="italic text-muted text-[13px] mt-0.5">
        Discussion page for the {profile.pageTitle} article
      </p>
    </header>
  );
}
