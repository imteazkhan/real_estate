import { ArrowRight, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { useState, type FormEvent } from "react";

import { newsletterSchema } from "@/lib/leads";
import { PROPERTY_TYPES } from "@/lib/listings";
import { useLeadForm } from "@/lib/use-lead-form";
import { Brand } from "./brand";
import { CONTACT_DETAILS } from "./contact";

const QUICK_LINKS = [
  ["Home", "#home"],
  ["Properties", "#properties"],
  ["About Us", "#about"],
  ["Our Agents", "#agents"],
  ["Contact", "#contact"],
] as const;

const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com", Icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com", Icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com", Icon: Linkedin },
  { label: "YouTube", href: "https://www.youtube.com", Icon: Youtube },
];

function Newsletter() {
  const { status, submit } = useLeadForm();
  const [invalid, setInvalid] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = newsletterSchema.safeParse(
      Object.fromEntries(new FormData(event.currentTarget)),
    );
    if (!parsed.success) return setInvalid(parsed.error.issues[0]?.message ?? "Check your email");
    setInvalid("");
    return void submit({ kind: "newsletter", ...parsed.data });
  };

  return (
    <div>
      <h2 className="text-base font-bold">Newsletter</h2>
      <p className="mt-3 text-[13px] text-muted-foreground">New homes and market notes by email.</p>
      {status === "sent" || status === "demo" ? (
        <p role="status" className="mt-4 rounded-2xl bg-accent/60 px-4 py-2.5 text-sm">
          {status === "sent" ? "You're on the list." : "Demo form: you were not subscribed."}
        </p>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-4 flex rounded-full bg-background p-1">
          <input
            name="email"
            type="email"
            aria-label="Email for newsletter"
            placeholder="Your email"
            autoComplete="email"
            className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-hidden"
          />
          <input
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <button
            type="submit"
            aria-label="Subscribe"
            disabled={status === "pending"}
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground disabled:opacity-60"
          >
            <ArrowRight className="size-4" />
          </button>
        </form>
      )}
      {(invalid || status === "error") && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {invalid || "That did not go through. Please try again."}
        </p>
      )}
    </div>
  );
}

export function Footer({ onCategory }: { onCategory: (type: string) => void }) {
  const link = "text-[13px] text-muted-foreground transition-colors hover:text-foreground";
  return (
    <footer className="overflow-hidden bg-card">
      <div className="shell grid gap-10 pt-16 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr_1.6fr]">
        <div>
          <Brand />
          <p className="mt-3 max-w-60 text-[13px] leading-6 text-muted-foreground">
            Thoughtfully chosen homes across Bangladesh, with honest guidance from first visit to
            keys.
          </p>
          <ul className="mt-5 flex gap-2">
            {SOCIAL.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-full bg-background transition-colors hover:bg-accent"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Quick links">
          <h2 className="text-base font-bold">Quick Links</h2>
          <ul className="mt-4 grid gap-2.5">
            {QUICK_LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} className={link}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-base font-bold">Categories</h2>
          <ul className="mt-4 grid gap-2.5">
            {PROPERTY_TYPES.map((type) => (
              <li key={type}>
                <button
                  type="button"
                  onClick={() => onCategory(type)}
                  className={`${link} cursor-pointer`}
                >
                  {type}s
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold">Contact</h2>
          <ul className="mt-4 grid gap-2.5 text-[13px] text-muted-foreground">
            {CONTACT_DETAILS.map((item) => (
              <li key={item.label}>{item.value}</li>
            ))}
          </ul>
        </div>
        <Newsletter />
      </div>

      <div className="shell flex flex-wrap justify-between gap-2 border-t py-5 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Verdara. All rights reserved.</p>
        <p>Listings, figures and profiles are demonstration data.</p>
      </div>
      <p
        aria-hidden="true"
        className="-mb-[0.24em] text-center font-display text-[18.5vw] leading-none font-extrabold tracking-[-0.04em] text-secondary select-none"
      >
        VERDARA
      </p>
    </footer>
  );
}
