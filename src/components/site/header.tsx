import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const markAsset = { url: "/odden-web-mark.png" };
import { navLinks } from "@/lib/site-config";
import { cn } from "@/lib/utils";

import { QuoteLink } from "./shared";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
        <Link
          to="/"
          hash="inicio"
          onClick={() => setOpen(false)}
          className="flex min-w-0 items-center gap-3"
          aria-label="Odden Web — início"
        >
          <img
            src={markAsset.url}
            alt=""
            width={352}
            height={499}
            className="h-9 w-auto shrink-0 sm:h-10"
          />
          <span className="font-display leading-none">
            <span className="block text-base font-semibold tracking-[0.18em]">ODDEN</span>
            <span className="mt-1 block text-[0.6rem] font-medium tracking-[0.42em] text-muted-foreground">
              WEB
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <Link
              key={link.hash}
              to="/"
              hash={link.hash}
              className="relative text-sm text-muted-foreground transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-foreground after:transition-all after:duration-300 hover:text-foreground hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <QuoteLink className="hidden px-5 py-2.5 sm:inline-flex">Solicitar orçamento</QuoteLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground/5 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        className={cn(
          "grid overflow-hidden transition-[grid-template-rows] duration-500 lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <nav
            className="flex flex-col gap-1 px-5 pb-6 sm:px-8"
            aria-label="Navegação mobile"
            {...(open ? {} : { inert: true })}
          >
            {navLinks.map((link) => (
              <Link
                key={link.hash}
                to="/"
                hash={link.hash}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3.5 font-display text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <QuoteLink onClick={() => setOpen(false)} className="mt-5 w-full">
              Solicitar orçamento
            </QuoteLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
