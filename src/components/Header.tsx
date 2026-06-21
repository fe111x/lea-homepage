"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/content";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const firstLink = mobileNavRef.current?.querySelector("a");
    firstLink?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        return;
      }

      if (e.key !== "Tab" || !mobileNavRef.current) return;

      const focusable = mobileNavRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeMenu]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)] ${
        scrolled || isOpen
          ? "bg-cream/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 md:px-12">
        <a
          href="#main-content"
          className="group rounded-sm"
          aria-label="Lea Luna Holzinger — Zur Startseite"
        >
          <span className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-navy transition-colors group-hover:text-navy-light">
            Lea Luna
          </span>
          <span className="ml-1 text-sm font-light text-gold-text">Holzinger</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-sm text-sm font-medium text-navy/80 transition-colors hover:text-navy"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontakt"
            className="rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-cream transition-all hover:bg-navy-light hover:shadow-lg"
          >
            Anfrage senden
          </a>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-sm text-navy md:hidden"
          aria-label={isOpen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {isOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 top-[calc(3.5rem+env(safe-area-inset-top,0px))] z-[-1] bg-navy/20 backdrop-blur-[2px] md:hidden"
            aria-label="Menü schließen"
            onClick={closeMenu}
            tabIndex={-1}
          />
          <nav
            ref={mobileNavRef}
            id="mobile-nav"
            className="animate-slide-down border-t border-navy/10 bg-cream/98 px-4 py-4 backdrop-blur-md sm:px-6 sm:py-6 md:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-navy/80 transition-colors hover:bg-navy/5 hover:text-navy active:bg-navy/10 sm:text-lg"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#kontakt"
                onClick={closeMenu}
                className="mt-3 flex min-h-11 items-center justify-center rounded-full bg-navy px-5 py-3 text-center text-sm font-medium text-cream transition-colors active:bg-navy-light"
              >
                Anfrage senden
              </a>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
