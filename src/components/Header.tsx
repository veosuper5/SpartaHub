import { Globe } from "lucide-react";
import { useState, useEffect } from "react";
import spartaLogo from "@/assets/sparta-helmet.png";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageModal from "@/components/LanguageModal";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { lang, t } = useLanguage();

  const navLinks = [
    { label: t.nav.home[lang], target: "#home" },
    { label: t.nav.presentation[lang], target: "#video" },
    { label: t.nav.pricing[lang], target: "#pricing" },
    { label: t.nav.howItWorks[lang], target: "#arsenal" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    if (target === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 ease-out"
        style={{ padding: scrolled ? "8px 5%" : "12px 0", willChange: "transform" }}
      >
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&display=swap" rel="stylesheet" />
        <div
          className="flex items-center justify-between rounded-2xl border border-white/5 backdrop-blur-lg transition-all duration-500 ease-out"
          style={{
            width: scrolled ? "85%" : "100%",
            maxWidth: scrolled ? "1200px" : "100%",
            padding: scrolled ? "10px 24px" : "16px 24px",
            background: scrolled ? "hsla(0, 0%, 8%, 0.7)" : "hsla(0, 0%, 5%, 0.6)",
            borderRadius: scrolled ? "16px" : "0",
            borderTop: scrolled ? undefined : "none",
            borderLeft: scrolled ? undefined : "none",
            borderRight: scrolled ? undefined : "none",
            willChange: "transform, opacity",
          }}
        >
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src={spartaLogo}
              alt="Sparta Hub Logo"
              className="drop-shadow-[0_0_10px_rgba(200,50,50,0.6)] transition-all duration-500"
              style={{ height: scrolled ? 38 : 48 }}
              loading="lazy"
            />
            <span
              className="font-black text-lg tracking-wide transition-all duration-500 overflow-hidden whitespace-nowrap"
              style={{
                fontFamily: "'Cinzel', serif",
                opacity: scrolled ? 0 : 1,
                maxWidth: scrolled ? 0 : "200px",
                color: "hsl(var(--foreground))",
              }}
            >
              Sparta Hub
            </span>
          </div>

          {/* Center Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-muted/60 backdrop-blur-md rounded-full px-2 py-1.5 border border-border/40">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={link.target}
                onClick={(e) => handleNav(e, link.target)}
                className="px-5 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted/80"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLangOpen(true)}
              className="hidden md:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Globe size={16} />
              <span>{t.langLabel[lang]}</span>
            </button>
          </div>
        </div>
      </header>

      <LanguageModal open={langOpen} onOpenChange={setLangOpen} />
    </>
  );
};

export default Header;
