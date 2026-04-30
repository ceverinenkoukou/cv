import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-16 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl font-bold gradient-text mb-3">
              C.E. Nkoukou Ndzogo
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Développeuse Web Fullstack passionnée, prête à donner vie à vos projets numériques.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="font-heading font-semibold mb-2">Contact</h4>
            <a href="mailto:ceverineelisee36@gmail.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
              <Mail size={16} /> ceverineelisee36@gmail.com
            </a>
            <a href="tel:+24174159811" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
              <Phone size={16} /> +241 74 15 98 11
            </a>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin size={16} /> Libreville, Gabon
            </div>
          </div>

          {/* Social */}
          {/* <div>
            <h4 className="font-heading font-semibold mb-4">Retrouvez-moi</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
              >
                <Github size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div> */}
        </div>

        <div className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Céverine-Elisée Nkoukou Ndzogo. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
