import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Download as DownloadIcon, FileText, Eye } from "lucide-react";

const CV_URL = "/cv.pdf";

export default function Download() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="telechargement" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/40 to-transparent" />
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
          <span className="text-sm font-semibold text-accent uppercase tracking-widest">Mon CV</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-2">
            Téléchargez mon <span className="gradient-text">CV</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Retrouvez l'ensemble de mon parcours, mes compétences et mes expériences
            dans un document prêt à consulter.
          </p>
        </div>

        <div
          className={`max-w-xl mx-auto bg-card border border-border rounded-2xl p-8 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 ${
            isVisible ? "animate-fade-in" : "opacity-0"
          }`}
          style={{ animationDelay: "0.2s", opacity: 0 }}
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="gradient-bg w-14 h-14 rounded-xl flex items-center justify-center shrink-0">
              <FileText size={26} className="text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-bold text-lg">CV — Céverine-Elisée Nkoukou Ndzogo</h3>
              <p className="text-sm text-muted-foreground">Format PDF · 1 page · Mis à jour 2026</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={CV_URL}
              download
              className="flex-1 gradient-bg text-primary-foreground px-6 py-3 rounded-full font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 transition-all hover:scale-[1.02]"
            >
              <DownloadIcon size={18} />
              Télécharger le PDF
            </a>
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 border-2 border-primary text-primary px-6 py-3 rounded-full font-semibold inline-flex items-center justify-center gap-2 hover:bg-primary hover:text-primary-foreground transition-all hover:scale-[1.02]"
            >
              <Eye size={18} />
              Aperçu en ligne
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
