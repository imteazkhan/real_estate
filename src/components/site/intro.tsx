import { SectionHeading } from "./section-heading";
import { useReveal } from "./use-reveal";

export function Intro() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="about" className="shell py-24 md:py-36">
      <SectionHeading lines={["Your Primary Home Might", "Begin to Feel Left Out."]}>
        <p>
          A second address by the river, a quieter flat for your parents, a first investment in a
          growing district. We help you find the next place with the same care as your first.
        </p>
        <a
          href="#contact"
          className="mt-4 inline-block border-b border-foreground pb-0.5 text-sm font-semibold text-foreground"
        >
          Talk to our team
        </a>
      </SectionHeading>
    </section>
  );
}
