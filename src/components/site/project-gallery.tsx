import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ProjectShot } from "@/lib/projects";
import { cn } from "@/lib/utils";

import { Reveal } from "./shared";

const navButton =
  "inline-flex size-11 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Thumb({ shot, onOpen }: { shot: ProjectShot; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ampliar imagem: ${shot.caption} (${shot.device === "desktop" ? "desktop" : "mobile"})`}
      className="group/thumb relative block w-full cursor-pointer overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-primary-glow/60 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <img
        src={shot.src}
        alt={shot.caption}
        width={shot.width}
        height={shot.height}
        loading="lazy"
        className="block h-auto w-full transition-transform duration-700 ease-out group-hover/thumb:scale-[1.04]"
      />
      <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-linear-to-t from-background/95 to-transparent px-3 pt-8 pb-2.5 text-left text-xs text-foreground">
        <span className="min-w-0 truncate">{shot.caption}</span>
        <Expand className="size-3.5 shrink-0 opacity-70" />
      </span>
    </button>
  );
}

export function ProjectGallery({
  name,
  desktop,
  mobile,
}: {
  name: string;
  desktop: ProjectShot[];
  mobile: ProjectShot[];
}) {
  const all = [...desktop, ...mobile];
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? undefined : all[index];
  const step = (delta: number) =>
    setIndex((value) => (value === null ? value : (value + delta + all.length) % all.length));

  return (
    <>
      <Reveal>
        <h3 className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
          Versão desktop
        </h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {desktop.map((shot, i) => (
            <Thumb key={shot.src} shot={shot} onOpen={() => setIndex(i)} />
          ))}
        </div>
      </Reveal>
      <Reveal className="mt-12">
        <h3 className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
          Versão mobile
        </h3>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {mobile.map((shot, i) => (
            <Thumb key={shot.src} shot={shot} onOpen={() => setIndex(desktop.length + i)} />
          ))}
        </div>
      </Reveal>

      <Dialog open={current !== undefined} onOpenChange={(open) => !open && setIndex(null)}>
        <DialogContent
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
          }}
          className="w-[calc(100vw-1.5rem)] max-w-6xl gap-4 rounded-2xl border-border bg-card p-3 pt-14 sm:p-5 sm:pt-14"
        >
          <DialogTitle className="sr-only">Galeria do projeto {name}</DialogTitle>
          <DialogDescription className="sr-only">
            Use as setas para navegar entre as imagens.
          </DialogDescription>
          {current ? (
            <>
              <div className="flex items-center justify-center overflow-hidden rounded-xl bg-background">
                <img
                  key={current.src}
                  src={current.src}
                  alt={`${current.caption} — ${name}`}
                  width={current.width}
                  height={current.height}
                  className={cn(
                    "block h-auto max-h-[70vh] w-auto max-w-full animate-in fade-in duration-300",
                    current.device === "mobile" && "max-h-[68vh]",
                  )}
                />
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Imagem anterior"
                  className={navButton}
                >
                  <ChevronLeft className="size-5" />
                </button>
                <p className="min-w-0 text-center text-sm" aria-live="polite">
                  <span className="block truncate font-display font-semibold">
                    {current.caption}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {current.device === "desktop" ? "Desktop" : "Mobile"} · {(index ?? 0) + 1} de{" "}
                    {all.length}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Próxima imagem"
                  className={navButton}
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
