import { Check } from "lucide-react";
import type { FormEvent } from "react";

import { enquirySchema } from "@/lib/leads";
import { useLeadForm } from "@/lib/use-lead-form";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-xl border border-transparent bg-background px-4 py-3 text-sm outline-hidden transition-colors placeholder:text-muted-foreground focus:border-ring";

interface Props {
  topic: string;
  defaultMessage?: string;
  className?: string;
}

export function EnquiryForm({ topic, defaultMessage = "", className }: Props) {
  const { status, submit } = useLeadForm();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = enquirySchema.safeParse({ topic, ...values });
    const form = event.currentTarget;
    const problem = form.querySelector<HTMLElement>("[data-error]");
    if (!parsed.success) {
      if (problem) problem.textContent = parsed.error.issues[0]?.message ?? "Please check the form";
      return;
    }
    if (problem) problem.textContent = "";
    void submit({ kind: "enquiry", ...parsed.data });
  };

  if (status === "sent" || status === "demo") {
    return (
      <div role="status" className={cn("rounded-2xl bg-accent/50 p-8 text-center", className)}>
        <Check className="mx-auto size-6" />
        <p className="mt-3 font-display text-xl font-bold">
          {status === "sent" ? "Thank you, your message was sent." : "This is a demo form."}
        </p>
        <p className="mt-1 text-sm">
          {status === "sent"
            ? "We will reply to the email you gave."
            : "Your details are valid, but nothing was sent: no inbox is connected yet."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("grid gap-3", className)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          name="name"
          aria-label="Your name"
          placeholder="Your name"
          autoComplete="name"
          className={field}
        />
        <input
          name="phone"
          aria-label="Phone (optional)"
          placeholder="Phone (optional)"
          autoComplete="tel"
          className={field}
        />
      </div>
      <input
        name="email"
        type="email"
        aria-label="Email address"
        placeholder="Email address"
        autoComplete="email"
        className={field}
      />
      <textarea
        name="message"
        aria-label="Message"
        placeholder="What are you looking for?"
        rows={4}
        defaultValue={defaultMessage}
        className={cn(field, "resize-none")}
      />
      <input
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <p data-error role="alert" className="text-sm text-destructive empty:hidden" />
      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          Your message was not sent. Please try again.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "pending"}
        className="cursor-pointer rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60"
      >
        {status === "pending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
