"use client";

import { useState, useEffect } from "react";
import { NAV_LINKS, CONTACTS, SITE } from "@/lib/constants";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "border-b border-border/80 bg-background/96 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container-narrow mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex h-16 items-center justify-between sm:h-[72px]">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group flex items-center gap-3"
          >
            <div className="flex h-7 w-7 items-center justify-center border border-primary/70 transition-colors duration-300 group-hover:border-primary group-hover:shadow-glow-sm">
              <span className="text-[10px] font-bold text-primary">ДЭ</span>
            </div>
            <span className="text-[11px] font-semibold tracking-[0.2em] text-foreground/90 uppercase transition-colors duration-200 group-hover:text-primary">
              {SITE.name}
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="relative text-[11px] font-medium tracking-[0.18em] text-muted uppercase transition-colors duration-200 hover:text-foreground after:absolute after:-bottom-px after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA buttons */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={CONTACTS.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost px-5 py-2.5 text-[10px]"
            >
              Telegram
            </a>
            <a
              href={CONTACTS.whatsapp.urlWithMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-5 py-2.5 text-[10px]"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            className="flex flex-col items-center justify-center gap-[5px] p-2 lg:hidden"
            aria-label={isMobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={isMobileMenuOpen}
          >
            <span
              className={`block h-px w-5 bg-foreground/80 transition-all duration-300 ${
                isMobileMenuOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-foreground/80 transition-all duration-200 ${
                isMobileMenuOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-foreground/80 transition-all duration-300 ${
                isMobileMenuOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-border/60 bg-background/98 backdrop-blur-md transition-all duration-350 lg:hidden ${
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-narrow mx-auto px-5 pb-8 pt-5 sm:px-8">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="border-b border-border/50 py-4 text-left text-[11px] font-medium tracking-[0.2em] text-muted uppercase transition-colors duration-200 hover:text-foreground last:border-b-0"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={CONTACTS.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost justify-center"
            >
              Написать в Telegram
            </a>
            <a
              href={CONTACTS.whatsapp.urlWithMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary justify-center"
            >
              Написать в WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
