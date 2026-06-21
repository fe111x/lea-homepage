"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { siteConfig } from "@/data/content";

const serviceOptions = [
  "Event- & Konferenzmoderation",
  "Mediation & Konfliktmoderation",
  "Professionelle Sprecherin",
  "Workshop & Training",
  "Content & Redaktion",
  "Sonstiges",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="section-padding bg-cream" aria-labelledby="contact-heading">
      <div className="container-max">
        <div className="mb-10 text-center sm:mb-16">
          <p className="mb-3 text-sm font-semibold tracking-widest text-gold-text uppercase">
            Lassen Sie uns sprechen
          </p>
          <h2
            id="contact-heading"
            className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy sm:text-3xl md:text-4xl"
          >
            Kontakt
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-rose to-gold" aria-hidden="true" />
          <p className="mx-auto mt-4 max-w-2xl px-2 text-sm text-navy/75 sm:mt-6 sm:px-0 sm:text-base">
            Sie planen ein Event oder brauchen eine Stimme für Ihr Projekt? Schreiben Sie
            mir — ich melde mich zeitnah.
          </p>
        </div>

        <div className="grid gap-8 sm:gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="space-y-4 sm:space-y-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex min-h-11 items-center gap-3 rounded-xl border border-navy/5 bg-white p-4 transition-all active:bg-cream/50 sm:gap-4 sm:p-5 sm:hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/5" aria-hidden="true">
                  <Mail className="h-5 w-5 text-navy" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-navy/70 uppercase">
                    E-Mail
                  </p>
                  <p className="break-all font-medium text-navy sm:break-normal">{siteConfig.email}</p>
                </div>
              </a>

              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="flex min-h-11 items-center gap-3 rounded-xl border border-navy/5 bg-white p-4 transition-all active:bg-cream/50 sm:gap-4 sm:p-5 sm:hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/5" aria-hidden="true">
                  <Phone className="h-5 w-5 text-navy" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-navy/70 uppercase">
                    Telefon
                  </p>
                  <p className="font-medium text-navy">{siteConfig.phone}</p>
                </div>
              </a>

              <div className="flex min-h-11 items-center gap-3 rounded-xl border border-navy/5 bg-white p-4 sm:gap-4 sm:p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/5" aria-hidden="true">
                  <MapPin className="h-5 w-5 text-navy" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-navy/70 uppercase">
                    Adresse
                  </p>
                  <p className="font-medium text-navy">{siteConfig.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-gradient-to-br from-navy to-navy-light p-5 text-cream sm:mt-8 sm:p-6">
              <p className="font-[family-name:var(--font-playfair)] text-lg font-semibold">
                Verfügbarkeit
              </p>
              <p className="mt-2 text-sm text-cream/90">
                Ich bin flexibel einsetzbar — sowohl in Wien als auch österreichweit und
                international. Termine nach Vereinbarung, auch am Wochenende.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div aria-live="polite" aria-atomic="true">
              {submitted ? (
                <div
                  role="status"
                  className="flex h-full flex-col items-center justify-center rounded-2xl border border-sage/30 bg-sage/5 p-8 text-center sm:p-12"
                >
                  <CheckCircle className="mb-4 h-16 w-16 text-sage" aria-hidden="true" />
                  <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-navy">
                    Vielen Dank für Ihre Anfrage!
                  </h3>
                  <p className="mt-3 max-w-md text-navy/75">
                    Ich habe Ihre Nachricht erhalten und melde mich innerhalb von 24 Stunden bei
                    Ihnen. Bis bald!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
                    }}
                    className="mt-6 min-h-11 rounded-sm px-4 py-2 text-sm font-medium text-navy underline underline-offset-4 hover:text-navy-light"
                  >
                    Neue Anfrage senden
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-navy/5 bg-white p-5 shadow-sm sm:p-8"
                  aria-labelledby="contact-heading"
                  noValidate
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy">
                        Name <span aria-hidden="true">*</span>
                        <span className="sr-only">(Pflichtfeld)</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-lg border border-navy/10 bg-cream/50 px-4 py-3 text-navy transition-colors outline-none focus:border-navy/30 focus:ring-2 focus:ring-navy/10"
                        placeholder="Ihr Name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
                        E-Mail <span aria-hidden="true">*</span>
                        <span className="sr-only">(Pflichtfeld)</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-lg border border-navy/10 bg-cream/50 px-4 py-3 text-navy transition-colors outline-none focus:border-navy/30 focus:ring-2 focus:ring-navy/10"
                        placeholder="ihre@email.at"
                      />
                    </div>
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
                        Telefon
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-lg border border-navy/10 bg-cream/50 px-4 py-3 text-navy transition-colors outline-none focus:border-navy/30 focus:ring-2 focus:ring-navy/10"
                        placeholder="+43 ..."
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="service"
                        className="mb-1.5 block text-sm font-medium text-navy"
                      >
                        Gewünschte Leistung
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full rounded-lg border border-navy/10 bg-cream/50 px-4 py-3 text-navy transition-colors outline-none focus:border-navy/30 focus:ring-2 focus:ring-navy/10"
                      >
                        <option value="">Bitte wählen...</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
                      Nachricht <span aria-hidden="true">*</span>
                      <span className="sr-only">(Pflichtfeld)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full resize-none rounded-lg border border-navy/10 bg-cream/50 px-4 py-3 text-navy transition-colors outline-none focus:border-navy/30 focus:ring-2 focus:ring-navy/10"
                      placeholder="Erzählen Sie mir von Ihrem Projekt oder Event..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-6 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-navy px-8 py-3.5 text-sm font-semibold text-cream transition-all hover:bg-navy-light hover:shadow-lg active:bg-navy-light"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Anfrage absenden
                  </button>

                  <p className="mt-4 text-xs text-navy/70">
                    Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Daten gemäß der
                    Datenschutzerklärung zu.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
