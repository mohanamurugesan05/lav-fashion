"use client";

import { useState, useEffect } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Collections", href: "#collections" },
  { label: "Why Choose Us", href: "#why" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const ids = navItems.map((n) => n.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const item = navItems.find((n) => n.href === `#${id}`);
            if (item) setActiveLink(item.label);
          }
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-200/70 bg-[#f8efe2]/80 shadow-[0_8px_30px_rgba(120,89,36,0.08)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-3 transition-transform duration-300 hover:-translate-y-0.5"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("home");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            setActiveLink("Home");
            setIsMenuOpen(false);
          }}
        >
          <img
            src="/images/logo.jpeg"
            alt="Lavyné Fashion logo"
            className="h-11 w-11 rounded-full object-cover ring-2 ring-amber-200/80"
          />
          <span
            className="text-xl font-semibold tracking-[0.08em] text-stone-800 sm:text-2xl"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Lavyné Fashion
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = activeLink === item.label;
            const id = item.href.replace("#", "");

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(id);
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  setActiveLink(item.label);
                }}
                className={`relative px-3 py-2 text-sm font-semibold uppercase tracking-[0.22em] text-stone-700 transition-all duration-300 hover:-translate-y-0.5 hover:text-[#C8A46A] ${
                  isActive ? "text-[#C8A46A]" : ""
                }`}
                style={{ fontFamily: '"Poppins", sans-serif' }}
              >
                <span className="relative pb-1">
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#C8A46A] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </span>
              </a>
            );
          })}

          <a
            href="https://wa.me/916380194250"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#C8A46A]/70 bg-[#C8A46A] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b29255]"
            style={{ fontFamily: '"Poppins", sans-serif' }}
          >
            WhatsApp
          </a>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <a
            href="https://wa.me/916380194250"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-amber-600 px-3 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-amber-700"
            style={{ fontFamily: '"Poppins", sans-serif' }}
          >
            WhatsApp
          </a>
          <button
            type="button"
            aria-label="Toggle navigation"
            className="rounded-full border border-stone-300 bg-white/70 p-2 text-stone-700 transition-all duration-300 hover:border-amber-400 hover:text-amber-700"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 8h16M4 16h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-amber-200/70 bg-[#f8efe2]/95 px-4 py-4 shadow-sm md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = activeLink === item.label;
              const id = item.href.replace("#", "");

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById(id);
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                    setActiveLink(item.label);
                    setIsMenuOpen(false);
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-medium uppercase tracking-[0.2em] transition-all duration-300 ${
                    isActive
                      ? "border-l-4 border-amber-500 bg-amber-50/80 text-amber-700"
                      : "text-stone-700 hover:bg-white/70 hover:text-amber-700"
                  }`}
                  style={{ fontFamily: '"Poppins", sans-serif' }}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}