import { Info } from "lucide-react";
import { pricing } from "@/data/content";

export default function Pricing() {
  return (
    <section id="preise" className="section-padding bg-white" aria-labelledby="pricing-heading">
      <div className="container-max">
        <div className="mb-10 text-center sm:mb-16">
          <p className="mb-3 text-sm font-semibold tracking-widest text-gold-text uppercase">
            Transparent & fair
          </p>
          <h2
            id="pricing-heading"
            className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy sm:text-3xl md:text-4xl"
          >
            Preisliste
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-rose to-gold" aria-hidden="true" />
          <p className="mx-auto mt-4 max-w-2xl px-2 text-sm text-navy/75 sm:mt-6 sm:px-0 sm:text-base">
            Orientierungspreise — jedes Projekt ist individuell. Gerne erstelle ich Ihnen ein
            maßgeschneidertes Angebot.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pricing.map((category) => (
            <div
              key={category.category}
              className="overflow-hidden rounded-2xl border border-navy/5 shadow-sm"
            >
              <div className="bg-gradient-to-r from-navy to-navy-light px-4 py-3.5 sm:px-6 sm:py-4">
                <h3 className="font-[family-name:var(--font-playfair)] text-base font-semibold text-cream sm:text-lg">
                  {category.category}
                </h3>
              </div>
              <div className="divide-y divide-navy/5 bg-cream/30">
                {category.items.map((item) => (
                  <div key={item.service} className="px-4 py-4 sm:px-6 sm:py-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                      <p className="min-w-0 text-sm font-medium text-navy">{item.service}</p>
                      <p className="shrink-0 font-[family-name:var(--font-playfair)] text-base font-bold text-navy sm:text-lg">
                        {item.price}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-navy/70">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-gold/30 bg-gold/5 p-4 sm:mt-10 sm:p-5">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" aria-hidden="true" />
          <div className="text-sm text-navy/75">
            <p className="font-medium text-navy">Hinweis zu den Preisen</p>
            <p className="mt-1">
              Alle Preise verstehen sich als Nettopreise zzgl. USt. Reisekosten außerhalb Wiens
              werden gesondert verrechnet. Für Non-Profit-Organisationen und längere
              Kooperationen biete ich Sonderkonditionen an.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
