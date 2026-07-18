import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Iglace — Compléments maison · Recettes healthy",
  description:
    "Des compléments alimentaires artisanaux et des recettes saines, réunis par la même conviction : ce qui est simple, transparent et fait maison est meilleur.",
};

const sectionLinks: Record<string, { label: string; href: string }> = {
  collection: { label: "Lire la philosophie", href: "#philosophie" },
  philosophie: { label: "Explorer les recettes", href: "#recettes" },
  recettes: { label: "Voir le lien", href: "#pont" },
};

function CrystalMotif({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g opacity="0.9">
        <path d="M200 40 L260 120 L200 200 L140 120 Z" />
        <path d="M200 200 L260 120 L320 200 L260 280 Z" />
        <path d="M200 200 L140 120 L80 200 L140 280 Z" />
        <path d="M200 200 L260 280 L200 360 L140 280 Z" />
        <path d="M200 200 L320 200 L260 280" />
        <path d="M200 200 L80 200 L140 280" />
        <path d="M200 40 L200 200" />
        <path d="M260 120 L260 280" />
        <path d="M140 120 L140 280" />
        <path d="M200 360 L200 200" />
      </g>
      <g opacity="0.4" strokeWidth="0.4">
        <path d="M200 40 L320 200" />
        <path d="M200 40 L80 200" />
        <path d="M200 360 L320 200" />
        <path d="M200 360 L80 200" />
      </g>
    </svg>
  );
}

function LeafGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M24 6 C16 14 12 24 14 34 C14 34 18 26 24 22 C30 18 34 14 34 14 C34 14 32 10 24 6 Z" />
      <path d="M14 34 C18 28 24 24 32 20" />
    </svg>
  );
}

function BowlGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 22 L40 22 C40 33 33 40 24 40 C15 40 8 33 8 22 Z" />
      <path d="M24 22 L24 14" />
      <path d="M18 14 L30 14" />
    </svg>
  );
}

function DropGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M24 6 C24 6 14 20 14 30 C14 36 18 42 24 42 C30 42 34 36 34 30 C34 20 24 6 24 6 Z" />
      <path d="M20 30 C20 33 22 35 24 35" />
    </svg>
  );
}

function QuoteMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 60"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 50 C8 34 16 24 30 20 L30 28 C22 31 18 37 18 46 L28 46 L28 56 L8 56 Z" />
      <path d="M44 50 C44 34 52 24 66 20 L66 28 C58 31 54 37 54 46 L64 46 L64 56 L44 56 Z" />
    </svg>
  );
}

function WaveMotif({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 300"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M20 80 C80 40 140 120 200 80 C240 56 270 70 290 90" />
      <path d="M10 140 C70 100 150 180 210 140 C250 116 280 130 300 150" opacity="0.7" />
      <path d="M20 200 C80 160 140 240 200 200 C240 176 270 190 290 210" opacity="0.5" />
      <path d="M10 260 C70 220 150 300 210 260 C250 236 280 250 300 270" opacity="0.3" />
    </svg>
  );
}

function BridgeLine({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <line x1="0" y1="20" x2="1200" y2="20" />
      <circle cx="600" cy="20" r="3" fill="currentColor" stroke="none" />
      <circle cx="200" cy="20" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="1000" cy="20" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SectionLink({ section }: { section: string }) {
  const link = sectionLinks[section];
  if (!link) return null;
  return (
    <div className="mt-16 sm:mt-20">
      <a
        href={link.href}
        className="group inline-flex items-center gap-3 text-sm tracking-wide text-[#7BA098] transition-colors duration-300 hover:text-[#2A2A2E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7BA098]"
      >
        <span className="h-px w-8 bg-[#D4C5A0] transition-all duration-300 group-hover:w-12" />
        <span className="font-sans uppercase tracking-[0.18em] text-xs">
          {link.label}
        </span>
      </a>
    </div>
  );
}

export default function Page() {
  return (
    <main className="bg-[#FAF7F2] text-[#2A2A2E] font-sans antialiased">
      {/* HERO — asymmetric editorial */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #2A2A2E 0 1px, transparent 1px 96px), repeating-linear-gradient(0deg, #2A2A2E 0 1px, transparent 1px 96px)",
          }}
        />
        <div className="mx-auto grid min-h-[88vh] max-w-7xl grid-cols-1 gap-12 px-6 py-24 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-16 lg:py-32">
          <div className="flex flex-col justify-center lg:col-span-7 lg:pr-12">
            <p className="mb-10 font-sans text-xs uppercase tracking-[0.28em] text-[#7BA098]">
              Compléments maison · Recettes healthy
            </p>
            <h1 className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.02] tracking-[-0.02em] text-[#2A2A2E]">
              Le bien-être,
              <br />
              préparé à la main
            </h1>
            <p className="mt-10 max-w-xl font-sans text-lg leading-[1.7] text-[#2A2A2E]/75">
              Des compléments alimentaires artisanaux et des recettes saines,
              réunis par la même conviction : ce qui est simple, transparent et
              fait maison est meilleur.
            </p>
            <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#collection"
                className="inline-flex items-center justify-center rounded-full bg-[#2A2A2E] px-7 py-3.5 font-sans text-sm tracking-wide text-[#FAF7F2] transition-all duration-300 hover:bg-[#7BA098] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7BA098]"
              >
                Découvrir les compléments
              </a>
              <a
                href="#recettes"
                className="inline-flex items-center justify-center gap-2 px-2 py-3.5 font-sans text-sm tracking-wide text-[#2A2A2E] transition-colors duration-300 hover:text-[#7BA098] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7BA098]"
              >
                Explorer les recettes
                <span aria-hidden="true" className="text-base leading-none">
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-5">
            <div className="relative aspect-square w-full max-w-md">
              <CrystalMotif className="absolute inset-0 h-full w-full text-[#A8C5D6]" />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-br from-[#A8C5D6]/10 via-transparent to-[#7BA098]/10 blur-2xl"
              />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 font-sans text-[0.65rem] uppercase tracking-[0.3em] text-[#7BA098]/70">
                Iglace
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="h-px w-full bg-[#D4C5A0]/40" />
        </div>
      </section>

      {/* COLLECTION — principle card grid */}
      <section id="collection" className="relative py-28 sm:py-36">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="mb-6 font-sans text-xs uppercase tracking-[0.24em] text-[#7BA098]">
                La collection
              </p>
              <h2 className="font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-[-0.02em]">
                Ce que fait maison veut dire
              </h2>
              <p className="mt-8 max-w-sm font-sans text-base leading-[1.7] text-[#2A2A2E]/70">
                Pas de promesses, pas de mystère. Trois principes qui définissent
                chaque préparation.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#D4C5A0]/30 bg-[#D4C5A0]/30 sm:grid-cols-3">
                {[
                  {
                    glyph: <LeafGlyph className="h-10 w-10 text-[#7BA098]" />,
                    title: "Ingrédients lisibles",
                    body: "Chaque composant est nommé, compris, justifié. Rien de caché, rien de superflu.",
                    detail: "Transparence totale",
                  },
                  {
                    glyph: <BowlGlyph className="h-10 w-10 text-[#7BA098]" />,
                    title: "Petites quantités",
                    body: "Préparé en batches limités pour préserver la fraîcheur et le soin apporté à chaque lot.",
                    detail: "Fabrication artisanale",
                  },
                  {
                    glyph: <DropGlyph className="h-10 w-10 text-[#7BA098]" />,
                    title: "Recettes éprouvées",
                    body: "Chaque complément suit une formule simple, testée et ajustée — comme une recette de cuisine.",
                    detail: "Savoir-faire maison",
                  },
                ].map((item, i) => (
                  <article
                    key={i}
                    className="group relative flex flex-col bg-[#FAF7F2] p-8 transition-all duration-500 hover:bg-[#FAF7F2] hover:-translate-y-1 sm:p-10"
                  >
                    <div className="mb-8 transition-colors duration-500 group-hover:text-[#A8C5D6]">
                      {item.glyph}
                    </div>
                    <h3 className="mb-4 font-serif text-2xl leading-tight tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <p className="mb-8 flex-1 font-sans text-sm leading-[1.7] text-[#2A2A2E]/70">
                      {item.body}
                    </p>
                    <p className="font-sans text-[0.7rem] uppercase tracking-[0.2em] text-[#7BA098]">
                      {item.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <SectionLink section="collection" />
        </div>
      </section>

      {/* PHILOSOPHIE — editorial narrative with pull quote */}
      <section
        id="philosophie"
        className="relative overflow-hidden bg-[#F3EFE7] py-28 sm:py-36"
      >
        <CrystalMotif className="pointer-events-none absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 text-[#A8C5D6]/25" />
        <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-10">
          <p className="mb-8 font-sans text-xs uppercase tracking-[0.24em] text-[#7BA098]">
            Le geste maison
          </p>
          <h2 className="mb-16 font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-[-0.02em]">
            Faire soi-même change tout
          </h2>

          <div className="mx-auto mb-16 flex justify-center">
            <QuoteMark className="h-16 w-20 text-[#D4C5A0]" />
          </div>

          <blockquote className="mb-16 font-sans text-[clamp(1.5rem,3vw,2.25rem)] font-light leading-[1.4] tracking-[-0.01em] text-[#2A2A2E]">
            Le complément alimentaire n&apos;est plus un produit opaque acheté
            en rayon — c&apos;est une recette, avec son auteur, son intention et
            son histoire.
          </blockquote>

          <div className="mx-auto max-w-xl">
            <p className="font-serif text-lg leading-[1.8] text-[#2A2A2E]/85">
              Quand on prépare soi-même, on choisit chaque ingrédient. On goûte,
              on ajuste, on recommence. Iglace part de cette intuition simple :
              reprendre le contrôle de ce que l&apos;on consomme, sans pour
              autant devenir chimiste.
            </p>
          </div>

          <SectionLink section="philosophie" />
        </div>
      </section>

      {/* RECETTES — alternating panels */}
      <section id="recettes" className="relative py-28 sm:py-36">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="mb-20 max-w-2xl">
            <p className="mb-6 font-sans text-xs uppercase tracking-[0.24em] text-[#7BA098]">
              Les recettes
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-[-0.02em]">
              Healthy ne veut pas dire compliqué
            </h2>
            <p className="mt-8 max-w-lg font-sans text-base leading-[1.7] text-[#2A2A2E]/70">
              Des recettes pensées pour le vrai quotidien : peu
              d&apos;ingrédients, des gestes simples, un résultat qui se déguste
              sans culpabilité.
            </p>
          </div>

          {/* Panel 1 — text left, visual right */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-5xl leading-none text-[#D4C5A0]">
                  01
                </span>
                <h3 className="font-serif text-[clamp(1.5rem,3vw,2.25rem)] leading-tight tracking-[-0.01em]">
                  Partager
                </h3>
              </div>
              <p className="mt-6 max-w-md font-sans text-base leading-[1.7] text-[#2A2A2E]/75">
                Une recette testée, aimée, refaite. On la transmet parce
                qu&apos;elle fonctionne, pas parce qu&apos;elle est parfaite.
              </p>
              <p className="mt-6 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-[#7BA098]">
                Le geste du partage
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl border border-[#D4C5A0]/25 bg-gradient-to-br from-[#F3EFE7] to-[#FAF7F2]">
                <WaveMotif className="absolute inset-0 h-full w-full p-8 text-[#7BA098]/40" />
              </div>
            </div>
          </div>

          {/* Panel 2 — visual left, text right */}
          <div className="mt-24 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl border border-[#D4C5A0]/25 bg-gradient-to-bl from-[#FAF7F2] to-[#EDF2F4]">
                <WaveMotif className="absolute inset-0 h-full w-full rotate-180 scale-x-[-1] p-8 text-[#A8C5D6]/45" />
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-5xl leading-none text-[#D4C5A0]">
                  02
                </span>
                <h3 className="font-serif text-[clamp(1.5rem,3vw,2.25rem)] leading-tight tracking-[-0.01em]">
                  S&apos;inspirer
                </h3>
              </div>
              <p className="mt-6 max-w-md font-sans text-base leading-[1.7] text-[#2A2A2E]/75">
                Parcourir les recettes des autres, adapter à ses goûts,
                improviser à partir d&apos;une base simple.
              </p>
              <p className="mt-6 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-[#7BA098]">
                L&apos;inspiration quotidienne
              </p>
            </div>
          </div>

          <SectionLink section="recettes" />
        </div>
      </section>

      {/* PONT — centered statement */}
      <section
        id="pont"
        className="relative overflow-hidden bg-[#2A2A2E] py-32 text-[#FAF7F2] sm:py-40"
      >
        <CrystalMotif className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 text-[#A8C5D6]/8" />
        <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-10">
          <p className="mb-12 font-sans text-xs uppercase tracking-[0.3em] text-[#A8C5D6]">
            Iglace
          </p>

          <div className="relative">
            <BridgeLine className="absolute left-1/2 top-1/2 h-10 w-full -translate-x-1/2 -translate-y-1/2 text-[#D4C5A0]/30" />
            <h2 className="relative mx-auto max-w-3xl bg-[#2A2A2E] px-8 font-serif text-[clamp(1.875rem,4.5vw,3.5rem)] leading-[1.1] tracking-[-0.02em]">
              Le complément est une recette.
              <br />
              La recette est un soin.
            </h2>
          </div>

          <p className="mx-auto mt-12 max-w-xl font-sans text-base leading-[1.7] text-[#FAF7F2]/70">
            Deux gestes, une même conviction : ce qui est préparé à la main, avec
            des ingrédients que l&apos;on comprend, nourrit mieux que ce que
            l&apos;on achète sans savoir.
          </p>
        </div>
      </section>
    </main>
  );
}
