import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

const navLinks = [
  { key: "nav.properties", href: "/#apartments" },
  { key: "nav.concierge", href: "/#why-choose-us" },
  { key: "nav.about", href: "/#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { lang, setLang, t, languages } = useLanguage();
  const currentLang = languages.find((l) => l.code === lang);

  useEffect(() => {
    const handleClick = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-50 h-16 sm:h-20 w-full bg-surface/80 backdrop-blur-xl shadow-sm transition-all duration-300">
      <nav className="mx-auto flex h-full w-full max-w-container-max items-center justify-between px-margin-mobile md:px-margin-desktop">
        <Link to="/" className="font-display-lg text-lg sm:text-title-lg font-bold tracking-tight text-primary whitespace-nowrap">
          LuxeStay
        </Link>

        <div className="hidden items-center gap-4 lg:gap-8 md:flex">
          {navLinks.map((link) =>
            isHome ? (
              <a key={link.key} href={link.href} className="font-label-md text-label-md text-secondary hover:text-primary transition-colors whitespace-nowrap">
                {t(link.key)}
              </a>
            ) : (
              <Link key={link.key} to={link.href} className="font-label-md text-label-md text-secondary hover:text-primary transition-colors whitespace-nowrap">
                {t(link.key)}
              </Link>
            )
          )}

          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 rounded-full border border-platinum px-3 py-1.5 text-label-sm font-label-sm text-secondary hover:text-primary transition-colors whitespace-nowrap"
            >
              {currentLang?.label}
              <FaChevronDown size={10} />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 w-36 rounded-xl bg-surface shadow-lg border border-platinum overflow-hidden z-50">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code); setLangOpen(false); }}
                    className={`w-full px-4 py-2.5 text-left text-label-sm font-label-sm transition hover:bg-surface-container ${
                      lang === l.code ? "bg-surface-container text-primary font-semibold" : "text-secondary"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button className="text-primary md:hidden" onClick={() => setOpen(!open)}>
          {open ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col items-center gap-4 bg-surface pb-6 pt-2 shadow-md md:hidden">
          {navLinks.map((link) =>
            isHome ? (
              <a key={link.key} href={link.href} className="font-label-md text-secondary" onClick={() => setOpen(false)}>
                {t(link.key)}
              </a>
            ) : (
              <Link key={link.key} to={link.href} className="font-label-md text-secondary" onClick={() => setOpen(false)}>
                {t(link.key)}
              </Link>
            )
          )}
          <div className="flex flex-wrap justify-center gap-2 pt-2 border-t border-platinum w-full px-6">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => { setLang(l.code); setOpen(false); }}
                className={`px-3 py-1 rounded-full text-label-sm whitespace-nowrap ${
                  lang === l.code ? "bg-primary text-on-primary" : "bg-surface-container text-secondary"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
