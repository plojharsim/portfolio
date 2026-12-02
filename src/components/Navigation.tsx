import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n, switchLangPath, type Lang } from "@/i18n";
import ScrollProgress from "@/components/ScrollProgress";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, pick, to } = useI18n();
  const homePath = to("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: to("home"), label: pick("Domů", "Home") },
    { href: to("story"), label: pick("Můj příběh", "My story") },
    { href: to("projects"), label: pick("Projekty", "Projects") },
    { href: to("blog"), label: "Blog" },
  ];

  const switchLang = (target: Lang) => {
    if (target === lang) return;
    navigate(switchLangPath(location.pathname, target));
    window.scrollTo({ top: 0, behavior: "instant" });
    setIsMobileMenuOpen(false);
  };

  const LangSwitch = () => (
    <div className="flex items-center rounded-full border border-border p-0.5 text-xs font-mono" role="group" aria-label={pick("Jazyk", "Language")}>
      {(["cs", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => switchLang(code)}
          aria-pressed={lang === code}
          lang={code}
          className={`px-2.5 py-1 rounded-full uppercase transition-colors ${
            lang === code ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-primary"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (location.pathname === href) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(href);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    setIsMobileMenuOpen(false);
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (location.pathname === homePath) {
      document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(homePath);
      setTimeout(() => {
        document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
    setIsMobileMenuOpen(false);
  };

  // Přidáme blur vždy, když je mobilní menu otevřené, nebo když uživatel scrollovat
  const shouldHaveBlur = isScrolled || isMobileMenuOpen;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${shouldHaveBlur ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"}`}>
      <div className="container px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href={homePath} onClick={(e) => handleNavClick(e, homePath)} className="text-xl font-bold text-gradient">
            plojharsim
          </a>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={location.pathname === link.href ? "page" : undefined}
                className={`relative text-sm transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-primary after:transition-all after:duration-300 ${
                  location.pathname === link.href
                    ? "text-primary after:w-full"
                    : "text-muted-foreground hover:text-primary after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </a>
            ))}
            <LangSwitch />
            <Button variant="glow" size="sm" asChild>
              <a href={`${homePath}#kontakt`} onClick={handleContactClick}>{pick("Kontaktuj mě", "Contact me")}</a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 text-foreground" aria-label={isMobileMenuOpen ? pick("Zavřít menu", "Close menu") : pick("Otevřít menu", "Open menu")} aria-expanded={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={location.pathname === link.href ? "page" : undefined}
                  className={`transition-colors ${location.pathname === link.href ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
                >
                  {link.label}
                </a>
              ))}
              <div className="self-start">
                <LangSwitch />
              </div>
              <Button variant="glow" size="sm" asChild>
                <a href={`${homePath}#kontakt`} onClick={handleContactClick}>
                  {pick("Kontaktuj mě", "Contact me")}
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
      <ScrollProgress />
    </nav>
  );
};

export default Navigation;