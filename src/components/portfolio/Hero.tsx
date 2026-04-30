import { ArrowDown, Mail, FolderOpen, Download } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-32 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
      <div className="absolute top-40 -right-32 w-72 h-72 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" style={{ animationDelay: "2s" }} />
      <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob" style={{ animationDelay: "4s" }} />

      {/* Geometric shapes */}
      <div className="absolute top-32 right-1/4 w-16 h-16 border-2 border-primary/30 rounded-lg animate-spin-slow" />
      <div className="absolute bottom-32 left-1/4 w-12 h-12 border-2 border-secondary/30 rounded-full animate-float" />
      <div className="absolute top-1/2 right-16 w-8 h-8 bg-accent/20 rotate-45 animate-float" style={{ animationDelay: "1s" }} />

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-fade-in">
          <div className="inline-block gradient-bg text-primary-foreground px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            Développeuse Web Fullstack
          </div>
        </div>

        <h1
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in"
          style={{ animationDelay: "0.15s", opacity: 0 }}
        >
          Céverine-Elisée
          <br />
          <span className="gradient-text">Nkoukou Ndzogo</span>
        </h1>

        <p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in"
          style={{ animationDelay: "0.3s", opacity: 0 }}
        >
          Passionnée par le développement web, je conçois des applications modernes
          et performantes avec Laravel, React, Django et bien plus.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in"
          style={{ animationDelay: "0.45s", opacity: 0 }}
        >
          <a
            href="#projets"
            className="gradient-bg text-primary-foreground px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity hover:scale-105 transform duration-200"
          >
            <FolderOpen size={18} />
            Voir mes projets
          </a>
          <a
            href="mailto:ceverineelisee36@gmail.com"
            className="border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-all hover:scale-105 transform duration-200"
          >
            <Mail size={18} />
            Me contacter
          </a>
          <a
            href="/cv.pdf" target="_blank" rel="noopener noreferrer"
            download
            className="border-2 border-accent text-accent px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2 hover:bg-accent hover:text-accent-foreground transition-all hover:scale-105 transform duration-200"
          >
            <Download size={18} />
            Télécharger mon CV
          </a>
        </div>

        <div className="mt-16 animate-bounce">
          <a href="#apropos" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={24} className="mx-auto" />
          </a>
        </div>
      </div>
    </section>
  );
}
