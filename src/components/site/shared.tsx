import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";

import { toast } from "sonner";

import { quoteMessage, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-shown={shown}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("reveal", className)}
    >
      {children}
    </div>
  );
}

const ctaBase =
  "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]";

const ctaVariants = {
  solid: "bg-foreground text-background hover:-translate-y-0.5 hover:shadow-glow",
  outline:
    "border border-border text-foreground hover:-translate-y-0.5 hover:border-foreground/60 hover:bg-foreground/5",
  whatsapp: "bg-whatsapp text-whatsapp-foreground hover:-translate-y-0.5 hover:shadow-glow",
} as const;

export function ctaClass(variant: keyof typeof ctaVariants = "solid", className?: string) {
  return cn(ctaBase, ctaVariants[variant], className);
}

export function CtaLink({
  variant = "solid",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof ctaVariants }) {
  return <a className={ctaClass(variant, className)} {...props} />;
}

/**
 * Quote button: opens the Instagram conversation with Odden Web and copies a ready-made
 * message, since Instagram links cannot arrive with the text already typed.
 */
export function QuoteLink({
  project,
  variant = "solid",
  className,
  onClick,
  ...props
}: Omit<ComponentProps<"a">, "href" | "target" | "rel"> & {
  project?: string;
  variant?: keyof typeof ctaVariants;
}) {
  return (
    <a
      href={siteConfig.instagramDmUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={ctaClass(variant, className)}
      onClick={(event) => {
        onClick?.(event);
        navigator.clipboard
          ?.writeText(quoteMessage(project))
          .then(() =>
            toast("Mensagem copiada", {
              description: "É só colar na conversa do Instagram e enviar.",
            }),
          )
          .catch(() => undefined);
      }}
      {...props}
    />
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.28em] text-primary-glow">
        <span className={cn("h-px w-8 bg-primary-glow", align === "center" && "hidden")} />
        {eyebrow}
      </p>
      <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tight text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

export function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("px-5 py-20 sm:px-8 sm:py-28", className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.25 8.24-1.4 0-2.77-.36-3.98-1.05l-.29-.17-3.11.82.83-3.04-.19-.31a8.2 8.2 0 0 1-1.26-4.4c0-4.55 3.7-8.24 8.25-8.24h-.24Zm-3.53 3.9c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.07-.11-.23-.17-.48-.29-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.45Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}
