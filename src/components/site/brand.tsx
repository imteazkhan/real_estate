import { cn } from "@/lib/utils";

export function Brand({ className }: { className?: string }) {
  return (
    <a
      href="#home"
      aria-label="Verdara home"
      className={cn("font-display text-lg tracking-[0.02em] uppercase", className)}
    >
      <span className="font-medium">Verd</span>
      <span className="font-extrabold">ara</span>
    </a>
  );
}
