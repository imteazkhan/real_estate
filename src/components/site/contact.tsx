import { EnquiryForm } from "./enquiry-form";
import { useReveal } from "./use-reveal";

export const CONTACT_DETAILS = [
  { label: "Office", value: "Road 00, Gulshan, Dhaka" },
  { label: "Phone", value: "+880 1X00-000000" },
  { label: "Email", value: "hello@example.com" },
];

export function Contact() {
  const ref = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      id="contact"
      aria-labelledby="contact-title"
      className="shell py-24 md:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="contact-title" className="display-lg">
            {["Let's talk about", "your next home."].map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <span data-line className="block">
                  {line}{" "}
                </span>
              </span>
            ))}
          </h2>
          <dl data-reveal className="mt-10 grid gap-5 sm:grid-cols-2">
            {CONTACT_DETAILS.map((item) => (
              <div key={item.label}>
                <dt className="text-xs text-muted-foreground">{item.label}</dt>
                <dd className="mt-1 text-sm font-semibold">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p data-reveal className="mt-5 text-xs text-muted-foreground">
            Placeholder contact details.
          </p>
        </div>
        <div data-reveal className="rounded-3xl bg-card p-6 shadow-soft md:p-9">
          <EnquiryForm topic="General enquiry" />
        </div>
      </div>
    </section>
  );
}
