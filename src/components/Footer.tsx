import { Heart } from "lucide-react";
import { useI18n } from "@/i18n";

const Footer = () => {
  const { pick } = useI18n();
  return (
    <footer className="py-8 border-t border-border">
      <div className="container px-4">
      <div className="flex flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-1 text-muted-foreground text-sm md:flex-row md:gap-2">
            <span>© {new Date().getFullYear()} Šimon Plojhar</span>
            <span className="hidden md:inline">|</span>
            <span className="flex items-center gap-1">
              {pick("Vytvořeno s", "Made with")} <Heart className="h-4 w-4 text-primary fill-primary" /> {pick("v České republice", "in the Czech Republic")}
            </span>
          </div>
          
          <div className="font-mono text-sm text-muted-foreground">
            @plojharsim
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
