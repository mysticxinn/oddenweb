const logoAsset = { url: "/odden-web-logo.png" };
import { Link } from "@tanstack/react-router";

import { navLinks, siteConfig, whatsappUrl } from "@/lib/site-config";

import { InstagramIcon, WhatsAppIcon } from "./shared";

export function SiteFooter() {
  const whatsapp = whatsappUrl();
  return (
    <footer className="border-t border-border bg-surface px-5 pt-16 pb-28 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <Link
            to="/"
            hash="inicio"
            aria-label="Odden Web — voltar ao início"
            className="shrink-0 self-center md:self-start"
          >
            <img
              src={logoAsset.url}
              alt="Odden Web"
              width={532}
              height={759}
              loading="lazy"
              className="h-28 w-auto"
            />
          </Link>
          <nav aria-label="Navegação do rodapé">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
              {navLinks.map((link) => (
                <li key={link.hash}>
                  <Link
                    to="/"
                    hash={link.hash}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            {siteConfig.instagramUrl ? (
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Odden Web"
                className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/60 hover:bg-foreground/5"
              >
                <InstagramIcon className="size-5" />
              </a>
            ) : (
              <span
                title="Instagram em breve"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm text-muted-foreground"
              >
                <InstagramIcon className="size-5" />
                Instagram em breve
              </span>
            )}
            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Odden Web"
                className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/60 hover:bg-foreground/5"
              >
                <WhatsAppIcon className="size-5" />
              </a>
            ) : null}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display font-semibold uppercase tracking-[0.24em] text-foreground">
            ODDEN WEB — DESIGN &amp; WEB DEVELOPMENT
          </p>
          <p>© {new Date().getFullYear()} Odden Web. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
