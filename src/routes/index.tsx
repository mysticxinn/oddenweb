import { createFileRoute } from "@tanstack/react-router";

import { Contact, FloatingWhatsApp } from "@/components/site/contact";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Portfolio } from "@/components/site/portfolio";
import {
  About,
  CallToAction,
  Differentials,
  Faq,
  Process,
  Services,
} from "@/components/site/sections";

const title = "Odden Web — Criação de sites profissionais";
const description =
  "Estúdio de criação de sites personalizados: sites institucionais, landing pages, sites comerciais e lojas virtuais que valorizam sua marca e conquistam clientes.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Differentials />
        <Process />
        <CallToAction />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
