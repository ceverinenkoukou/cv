import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ExternalLink, Code } from "lucide-react";

const projects = [
  {
    title: "Teach Gabon",
    description:
      "Plateforme d'apprentissage en ligne, offrant des cours interactifs et des ressources éducatives pour les élèves et les étudiants gabonais, avec un système de gestion de contenu robuste.",
    tags: ["Django", "Python", "Supabase", "vite.js"],
    color: "from-primary to-secondary",
    link: "https://teachgabon.com/",
  },
  {
    title: "Mariage-qr",
    description:
      "Application de génération de QR codes pour les mariages, permettant aux couples de créer des cartes de visite numériques et de partager leurs informations.",
    tags: ["React", "Django", "PostgreSQL", "Tailwind CSS"],
    color: "from-secondary to-accent",
    link: "https://mariage-qr-gold.vercel.app/",
  },
  // {
  //   title: "Intranet d'Entreprise",
  //   description:
  //     "Plateforme intranet complète pour la communication interne, la gestion documentaire et le suivi de projets, avec authentification et gestion des rôles.",
  //   tags: ["PHP", "PostgreSQL", "HTML/CSS", "JavaScript"],
  //   color: "from-accent to-primary",
  // },
  // {
  //   title: "Site Web Vitrine",
  //   description:
  //     "Site web responsive conçu et développé en équipe, de l'intégration des maquettes au déploiement, avec gestion de contenu dynamique.",
  //   tags: ["HTML", "CSS", "PHP", "MySQL"],
  //   color: "from-primary to-accent",
  // },
];

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projets" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/50 to-transparent" />
      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
          <span className="text-sm font-semibold text-accent uppercase tracking-widest">Portfolio</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-2">
            Mes <span className="gradient-text">Projets</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`group relative bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 ${
                isVisible ? "animate-fade-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.15}s`, opacity: 0 }}
            >
              {/* Color bar */}
              <div className={`h-1.5 bg-gradient-to-r ${project.color}`} />

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="bg-muted w-10 h-10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Code size={20} className="text-primary" />
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ouvrir le projet ${project.title}`}
                  >
                    <ExternalLink
                      size={16}
                      className="text-muted-foreground group-hover:text-primary transition-colors"
                    />
                  </a>
                </div>

                <h3 className="font-heading font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-muted text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
