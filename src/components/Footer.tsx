import { siteConfig } from "@/data/content";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-navy/5 bg-white px-4 py-10 sm:px-6 sm:py-12 md:px-12">
      <div className="container-max">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:gap-6">
          <div className="text-center md:text-left">
            <p className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-navy">
              {siteConfig.name}
            </p>
            <p className="text-sm text-navy/70">{siteConfig.title} · {siteConfig.location}</p>
          </div>

          <nav className="grid w-full max-w-xs grid-cols-2 gap-x-4 gap-y-1 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-6 md:justify-end" aria-label="Fußnavigation">
            <a href="#ueber-mich" className="flex min-h-11 items-center justify-center rounded-lg px-2 text-sm text-navy/75 transition-colors hover:text-navy active:bg-navy/5 sm:min-h-0 sm:justify-start sm:px-1 sm:py-2">
              Über mich
            </a>
            <a href="#angebote" className="flex min-h-11 items-center justify-center rounded-lg px-2 text-sm text-navy/75 transition-colors hover:text-navy active:bg-navy/5 sm:min-h-0 sm:justify-start sm:px-1 sm:py-2">
              Angebote
            </a>
            <a href="#preise" className="flex min-h-11 items-center justify-center rounded-lg px-2 text-sm text-navy/75 transition-colors hover:text-navy active:bg-navy/5 sm:min-h-0 sm:justify-start sm:px-1 sm:py-2">
              Preise
            </a>
            <a href="#referenzen" className="flex min-h-11 items-center justify-center rounded-lg px-2 text-sm text-navy/75 transition-colors hover:text-navy active:bg-navy/5 sm:min-h-0 sm:justify-start sm:px-1 sm:py-2">
              Referenzen
            </a>
            <a href="#kontakt" className="col-span-2 flex min-h-11 items-center justify-center rounded-lg px-2 text-sm text-navy/75 transition-colors hover:text-navy active:bg-navy/5 sm:col-span-1 sm:min-h-0 sm:justify-start sm:px-1 sm:py-2">
              Kontakt
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-navy/5 pt-6 text-center sm:pt-8">
          <p className="text-xs text-navy/70">
            © {currentYear} {siteConfig.name}. Alle Rechte vorbehalten.
          </p>
          <div className="mt-2 flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-4">
            <a href="#" className="flex min-h-11 items-center rounded-lg px-3 py-2 text-xs text-navy/70 transition-colors hover:text-navy active:bg-navy/5 sm:min-h-0">
              Impressum
            </a>
            <a href="#" className="flex min-h-11 items-center rounded-lg px-3 py-2 text-xs text-navy/70 transition-colors hover:text-navy active:bg-navy/5 sm:min-h-0">
              Datenschutz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
