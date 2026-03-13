import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-xl font-display font-bold gradient-text-combined mb-4">
              Pireney Yarimoroli
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Ispaniya va Portugaliya haqida interaktiv ta'limiy platforma. Pireney yarimorolining
              geografiyasi, tarixi, madaniyati va ko'proq ma'lumotlar.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Sahifalar</h4>
            <div className="flex flex-col gap-2">
              {[
                { path: "/geography", label: "Geografiya" },
                { path: "/spain", label: "Ispaniya" },
                { path: "/portugal", label: "Portugaliya" },
                { path: "/culture", label: "Madaniyat" },
                { path: "/history", label: "Tarix" },
                { path: "/quiz", label: "Viktorina" },
                { path: "/gallery", label: "Galereya" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Loyiha haqida</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Ushbu veb-sayt ta'lim maqsadlarida yaratilgan. Pireney yarimoroli mamlakatlari —
              Ispaniya va Portugaliya haqida o'zbek tilida ma'lumot beradi.
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Manbalar: Wikipedia, Britannica, National Geographic
            </p>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            <Heart className="w-4 h-4 text-spain-red" /> bilan yaratilgan
          </p>
          <p className="text-sm text-muted-foreground">
            © 2026 Pireney Yarimoroli — Ta'limiy Loyiha
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
