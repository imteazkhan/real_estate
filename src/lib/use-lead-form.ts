import { useState } from "react";

import type { EnquiryInput, NewsletterInput } from "./leads";

/** Where form submissions are POSTed as JSON. Unset: the forms run in demo mode and send nothing. */
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

type Lead = ({ kind: "enquiry" } & EnquiryInput) | ({ kind: "newsletter" } & NewsletterInput);
type Status = "idle" | "pending" | "sent" | "demo" | "error";

export function useLeadForm() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (lead: Lead) => {
    if (!ENDPOINT) return setStatus("demo");
    setStatus("pending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(lead),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return { status, submit };
}
