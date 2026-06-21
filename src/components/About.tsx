import Image from "next/image";
import { about, experience } from "@/data/content";

export default function About() {
  return (
    <section id="ueber-mich" className="section-padding bg-white" aria-labelledby="about-heading">
      <div className="container-max">
        <div className="mb-8 sm:mb-12">
          <p className="mb-2 text-sm font-semibold tracking-widest text-gold-text uppercase">
            Steckbrief
          </p>
          <h2
            id="about-heading"
            className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy sm:text-3xl md:text-4xl"
          >
            Über mich
          </h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-rose to-gold" aria-hidden="true" />
        </div>

        <div className="grid items-start gap-8 sm:gap-10 md:grid-cols-[min(280px,40%)_1fr] md:gap-14">
          <div className="mx-auto w-full max-w-[260px] sm:max-w-[280px] md:mx-0 md:max-w-none">
            <div className="overflow-hidden rounded-2xl shadow-lg shadow-navy/10 ring-1 ring-navy/5">
              <Image
                src="/images/lea-portrait.png"
                alt="Porträtfoto von Lea Luna Holzinger, Sprecherin und Moderatorin aus Wien"
                width={310}
                height={464}
                unoptimized
                className="h-auto w-full object-cover object-top"
              />
            </div>
            <p className="mt-4 text-center text-sm text-navy/70 md:text-left">
              Wien · 34 Jahre · MA Geschichte
            </p>
          </div>

          <div>
            <p className="text-sm leading-relaxed text-navy/80 sm:text-base md:text-lg">{about.intro}</p>

            <dl className="mt-6 grid gap-x-6 gap-y-4 sm:mt-8 sm:grid-cols-2 sm:gap-x-8">
              {about.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-semibold tracking-wide text-navy/70 uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-sm text-navy">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-10 sm:mt-14">
          <h3 className="mb-4 font-[family-name:var(--font-playfair)] text-lg font-semibold text-navy sm:mb-6 sm:text-xl">
            Kompetenzen
          </h3>
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {about.skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-navy/5 bg-cream/40 p-4 sm:p-5"
              >
                <p className="mb-3 text-sm font-semibold text-navy">{group.title}</p>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-navy/75">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-text" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-10 sm:mt-14 sm:gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 font-[family-name:var(--font-playfair)] text-lg font-semibold text-navy sm:mb-6 sm:text-xl">
              Ausbildung
            </h3>
            <div className="space-y-6">
              {about.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="relative border-l-2 border-gold/40 pl-6"
                >
                  <div className="absolute top-1.5 -left-[5px] h-2 w-2 rounded-full bg-gold-text" aria-hidden="true" />
                  <p className="font-semibold text-navy">{edu.degree}</p>
                  <p className="text-sm text-navy/75">
                    {edu.institution} · {edu.period}
                  </p>
                  <p className="mt-1 text-sm text-navy/70">{edu.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-[family-name:var(--font-playfair)] text-lg font-semibold text-navy sm:mb-6 sm:text-xl">
              Berufserfahrung
            </h3>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.company} className="rounded-xl bg-cream/60 p-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                    <p className="font-semibold text-navy">{exp.role}</p>
                    <span className="text-xs text-navy/70 sm:shrink-0">{exp.period}</span>
                  </div>
                  <p className="text-sm text-gold-text">{exp.company}</p>
                  <p className="mt-1 text-sm text-navy/75">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
