import { Quote } from "lucide-react";
import { references } from "@/data/content";

export default function References() {
  return (
    <section id="referenzen" className="section-padding relative overflow-hidden" aria-labelledby="references-heading">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" aria-hidden="true" />

      <div className="absolute top-0 -right-20 h-64 w-64 rounded-full bg-rose/10 blur-3xl sm:right-0 sm:h-96 sm:w-96" aria-hidden="true" />
      <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-gold/10 blur-3xl sm:bottom-0 sm:left-0 sm:h-80 sm:w-80" aria-hidden="true" />

      <div className="container-max relative">
        <div className="mb-10 text-center sm:mb-16">
          <p className="mb-3 text-sm font-semibold tracking-widest text-gold uppercase">
            Stimmen meiner Kunden
          </p>
          <h2
            id="references-heading"
            className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-cream sm:text-3xl md:text-4xl"
          >
            Referenzen
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-rose to-gold" aria-hidden="true" />
        </div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          {references.map((ref) => (
            <blockquote
              key={ref.company}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all sm:p-8 md:hover:bg-white/10"
            >
              <Quote className="mb-3 h-7 w-7 text-gold/80 sm:mb-4 sm:h-8 sm:w-8" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-cream/90 italic sm:text-base">&ldquo;{ref.quote}&rdquo;</p>
              <footer className="mt-4 border-t border-white/10 pt-4 sm:mt-6 sm:pt-6">
                <p className="font-semibold text-cream">{ref.person}</p>
                <p className="text-sm text-cream/80">{ref.position}</p>
                <p className="mt-2 inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-medium text-gold">
                  {ref.role}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>

        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mt-12 sm:gap-8"
          aria-label="Bekannte Auftraggeber und Medien"
        >
          {["vielgesundheit.at", "vienna.at", "ORF", "Wiener Zeitung", "derStandard"].map(
            (logo) => (
              <span
                key={logo}
                className="font-[family-name:var(--font-playfair)] text-sm text-cream/75 sm:text-lg"
              >
                {logo}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
