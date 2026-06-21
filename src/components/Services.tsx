import {
  Mic2,
  Handshake,
  Volume2,
  GraduationCap,
  PenLine,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/data/content";

const iconMap: Record<string, LucideIcon> = {
  Mic2,
  Handshake,
  Volume2,
  GraduationCap,
  PenLine,
  MessageCircle,
};

export default function Services() {
  return (
    <section id="angebote" className="section-padding relative overflow-hidden" aria-labelledby="services-heading">
      <div className="absolute inset-0 bg-gradient-to-b from-cream to-rose-light/20" aria-hidden="true" />

      <div className="container-max relative">
        <div className="mb-10 text-center sm:mb-16">
          <p className="mb-3 text-sm font-semibold tracking-widest text-gold-text uppercase">
            Was ich biete
          </p>
          <h2
            id="services-heading"
            className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy sm:text-3xl md:text-4xl"
          >
            Meine Angebote
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-rose to-gold" aria-hidden="true" />
          <p className="mx-auto mt-4 max-w-2xl px-2 text-sm text-navy/75 sm:mt-6 sm:px-0 sm:text-base">
            Das sind meine Schwerpunkte — je nach Projekt kann ich auch Kombinationen
            anbieten. Einfach fragen.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <article
                key={service.id}
                className="group rounded-2xl border border-navy/5 bg-white p-5 shadow-sm transition-all duration-300 sm:p-8 md:hover:-translate-y-1 md:hover:shadow-xl md:hover:shadow-navy/5"
              >
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-navy-light text-cream transition-transform group-hover:scale-110"
                  aria-hidden="true"
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-navy sm:text-xl">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/75">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-navy/75"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-text" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
