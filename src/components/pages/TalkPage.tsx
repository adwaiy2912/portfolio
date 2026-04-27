import { useState } from "react";
import { TalkTitle } from "@/components/article/PageTitle";
import { Hatnote } from "@/components/article/Hatnote";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "@/content/profile";
import { talkThreads } from "@/content/talk";
import { cn } from "@/utils/cn";

const MAX_NAME = 100;
const MAX_EMAIL = 200;
const MAX_MESSAGE = 4000;

function ContactForm() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim().slice(0, MAX_NAME);
    const cleanFrom = from.trim().slice(0, MAX_EMAIL);
    const cleanMessage = message.trim().slice(0, MAX_MESSAGE);
    const subject = encodeURIComponent(
      `Adwaiypedia talk page - message from ${cleanName || "anonymous reader"}`,
    );
    const body = encodeURIComponent(
      `From: ${cleanName} <${cleanFrom}>\n\n${cleanMessage}\n\n- sent via adwaiypedia talk page`,
    );
    const href = `mailto:${profile.social.email}?subject=${subject}&body=${body}`;
    window.location.href = href;
    setOpened(true);
  };

  return (
    <form
      onSubmit={submit}
      className={cn(
        "mt-3 border border-border-light bg-panel/40 p-4 space-y-3",
      )}
      aria-label="Contact form (composes a mailto: link locally)"
    >
      <div className="grid sm:grid-cols-2 gap-3">
        <label className="block text-sm">
          <span className="block mb-1 text-ink font-semibold">Your name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={MAX_NAME}
            autoComplete="name"
            className="w-full px-2 py-1.5 bg-page border border-border rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-accent/40"
          />
        </label>
        <label className="block text-sm">
          <span className="block mb-1 text-ink font-semibold">Your email</span>
          <input
            type="email"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            required
            maxLength={MAX_EMAIL}
            autoComplete="email"
            className="w-full px-2 py-1.5 bg-page border border-border rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-accent/40"
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="block mb-1 text-ink font-semibold">Message</span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          maxLength={MAX_MESSAGE}
          rows={5}
          className="w-full px-2 py-1.5 bg-page border border-border rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 font-sans"
        />
        <span className="block text-xs text-muted mt-1">
          {message.length}/{MAX_MESSAGE} characters. The message is composed
          locally; submitting opens your default mail client to{" "}
          <code>{profile.social.email}</code>.
        </span>
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className={cn(
            "btn-primary inline-flex items-center px-3 py-1.5 text-sm rounded-sm",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
          )}
        >
          Open mail draft
        </button>
        <a
          href={`mailto:${profile.social.email}`}
          className="text-sm text-link"
        >
          …or just email directly
        </a>
        {opened && (
          <span className="text-xs text-muted" role="status">
            Mail client opened. If nothing happened, copy{" "}
            <code>{profile.social.email}</code>.
          </span>
        )}
      </div>
    </form>
  );
}

export function TalkPage() {
  return (
    <article id="main" className="min-w-0 max-w-article" aria-labelledby="page-title">
      <TalkTitle />
      <hr className="wiki-divider" />
      <Hatnote>
        This is the <strong>Talk</strong> page for the article{" "}
        <a href="?">Adwaiy Singh</a>. It is here to host comments,
        clarifications and direct contact. No data submitted via the form on
        this page is stored or transmitted by the site itself - submissions
        open your local mail client.
      </Hatnote>

      {talkThreads.map((thread) => (
        <section
          key={thread.id}
          aria-labelledby={`thread-${thread.id}`}
          className="scroll-mt-32"
        >
          <h2 id={thread.id} className="scroll-mt-32">
            <span>{thread.heading}</span>
          </h2>
          <div className="mt-1">{thread.body}</div>

          {thread.id === "contact" && <ContactForm />}

          {thread.replies && thread.replies.length > 0 && (
            <ul className="list-none p-0 space-y-3 mt-3">
              {thread.replies.map((r, i) => (
                <li
                  key={`${thread.id}-reply-${i}`}
                  className="border-l-2 border-border-light pl-3 ml-1"
                >
                  <div className="flex items-baseline gap-2 text-sm">
                    <span
                      aria-hidden
                      className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-panel-2 text-xs font-semibold"
                    >
                      {r.initials}
                    </span>
                    <span className="font-semibold">{r.author}</span>
                    <span className="text-muted text-xs">{r.timestamp}</span>
                  </div>
                  <div className="mt-1 text-sm">{r.body}</div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <div className="mt-8 border-t border-border-light pt-4 text-sm text-muted">
        <p>
          Want to add a new section?{" "}
          <ExternalLink
            href={`mailto:${profile.social.email}?subject=${encodeURIComponent(
              "Adwaiypedia: new talk-page thread",
            )}`}
          >
            Open a fresh email thread
          </ExternalLink>
          . Threads on this page are signed{" "}
          <code>- Adwaiy Singh ({new Date().getFullYear()})</code>.
        </p>
      </div>
    </article>
  );
}
