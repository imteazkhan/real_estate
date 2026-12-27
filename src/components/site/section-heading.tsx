import type { ReactNode } from "react";

interface Props {
  /** Each entry is one headline line, revealed on its own. */
  lines: string[];
  id?: string;
  children?: ReactNode;
}

export function SectionHeading({ lines, id, children }: Props) {
  return (
    <div className="grid items-end gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-16">
      <h2 id={id} className="display-lg">
        {lines.map((line) => (
          <span key={line} className="block overflow-hidden pb-[0.08em]">
            <span data-line className="block">
              {line}{" "}
            </span>
          </span>
        ))}
      </h2>
      {children ? (
        <div
          data-reveal
          className="max-w-sm text-[15px] leading-7 text-muted-foreground md:justify-self-end"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
