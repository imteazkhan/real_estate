import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { Brand } from "./brand";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "properties", label: "Properties" },
  { id: "about", label: "About Us" },
  { id: "agents", label: "Our Agents" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const target = useRef<string | null>(null);

  // The menu's height animation cancels a scroll started by the click, so scroll once it has closed.
  const scrollToTarget = () => {
    if (!target.current) return;
    window.history.pushState(null, "", `#${target.current}`);
    document.getElementById(target.current)?.scrollIntoView();
    target.current = null;
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const line = window.innerHeight * 0.4;
      let current = "home";
      let best = -Infinity;
      for (const { id } of LINKS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && top > best) {
          best = top;
          current = id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500",
        (scrolled || open) && "bg-background/75 shadow-soft backdrop-blur-xl",
      )}
    >
      <div
        className={cn(
          "shell flex items-center justify-between gap-4 transition-[height] duration-500",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <Brand />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center rounded-full bg-primary p-1">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "location" : undefined}
                  className={cn(
                    "relative block rounded-full px-5 py-2 text-[13px] font-medium transition-colors",
                    active === link.id
                      ? "text-primary"
                      : "text-primary-foreground/80 hover:text-primary-foreground",
                  )}
                >
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-card"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#search"
            className="rounded-full bg-primary px-5 py-2.5 text-[13px] font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Get Started
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 cursor-pointer place-items-center rounded-full bg-card lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence onExitComplete={scrollToTarget}>
        {open && (
          <motion.nav
            aria-label="Mobile"
            className="overflow-hidden lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <ul className="shell pb-6">
              {LINKS.map((link) => (
                <li key={link.id} className="border-t">
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      target.current = link.id;
                      setOpen(false);
                    }}
                    className="block py-3.5 font-display text-2xl font-semibold tracking-tight"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
