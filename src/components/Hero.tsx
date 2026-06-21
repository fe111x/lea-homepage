import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/data/content";

export default function Hero() {
  return (
    <section className="relative flex min-h-[75vh] items-center overflow-hidden pt-20 pb-20 sm:min-h-[70vh] sm:pt-24 sm:pb-16" aria-labelledby="hero-heading">
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-rose-light/20 to-sky/15" aria-hidden="true" />
      <div className="absolute top-16 -right-16 h-48 w-48 rounded-full bg-rose/15 blur-3xl sm:top-20 sm:right-0 sm:h-72 sm:w-72" aria-hidden="true" />
      <div className="absolute -bottom-8 -left-16 h-40 w-40 rounded-full bg-sky/15 blur-3xl sm:bottom-10 sm:left-0 sm:h-64 sm:w-64" aria-hidden="true" />

      <div className="container-max relative w-full min-w-0 px-4 sm:px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="animate-fade-in-up text-sm text-navy/75 sm:text-base md:text-lg">
            Hallo, ich bin Lea.
          </p>

          <h1
            id="hero-heading"
            className="animate-fade-in-up animation-delay-200 mt-2 font-[family-name:var(--font-playfair)] text-[clamp(1.875rem,7vw,3rem)] leading-[1.15] font-bold text-balance text-navy sm:mt-3 sm:text-4xl md:text-5xl"
          >
            {siteConfig.name}
          </h1>

          <p className="animate-fade-in-up animation-delay-400 mt-2 text-base text-gold-text sm:text-lg md:text-xl">
            {siteConfig.title} · Wien
          </p>

          <p className="animate-fade-in-up animation-delay-400 mt-4 text-sm leading-relaxed text-navy/75 sm:mt-6 sm:text-base md:text-lg">
            {siteConfig.tagline}
          </p>

          <div className="animate-fade-in-up animation-delay-600 mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="#kontakt"
              className="flex min-h-11 items-center justify-center rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-cream transition-all hover:bg-navy-light active:bg-navy-light sm:w-auto"
            >
              Schreib mir
            </a>
            <a
              href="#angebote"
              className="flex min-h-11 items-center justify-center rounded-full border border-navy/20 px-7 py-3.5 text-sm font-semibold text-navy transition-all hover:border-navy/40 hover:bg-white/50 active:bg-white/70 sm:w-auto"
            >
              Was ich anbiete
            </a>
          </div>
        </div>
      </div>

      <a
        href="#ueber-mich"
        className="absolute bottom-4 left-1/2 flex min-h-11 min-w-11 -translate-x-1/2 items-center justify-center rounded-sm text-navy/60 transition-colors hover:text-navy sm:bottom-6"
        aria-label="Weiter zum Abschnitt Über mich"
      >
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
