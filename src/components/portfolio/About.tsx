import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Code2, Globe, Database, Palette, Terminal, Languages } from "lucide-react";

const skills = [
  { name: "Docker", icon: Code2, color: "bg-primary" },
  { name: "React / JavaScript", icon: Globe, color: "bg-secondary" },
  { name: "Django / Python", icon: Terminal, color: "bg-accent" },
  { name: "PostgreSQL / MySQL", icon: Database, color: "bg-primary" },
  { name: "HTML / CSS / Tailwind", icon: Palette, color: "bg-secondary" },
  { name: "Git / GitHub", icon: Code2, color: "bg-accent" },
];

const languages = [
  { lang: "Français", level: "Natif", percent: 100 },
  { lang: "Anglais", level: "Intermédiaire", percent: 55 },
];

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="apropos" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/50 to-transparent" />
      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">À propos</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-2">
            Qui <span className="gradient-text">suis-je ?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? "animate-fade-in-left" : "opacity-0"}`}>
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              Développeuse web fullstack basée à <strong className="text-foreground">Libreville, Gabon</strong>,
              je suis passionnée par la création d'applications web complètes et performantes.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mb-8">
              Avec une expérience en <strong className="text-foreground">Laravel, Django et React</strong>,
              je maîtrise le cycle complet du développement web — de la conception de bases de données
              à la mise en production, en passant par la création d'interfaces utilisateur intuitives.
            </p>

            {/* Languages */}
            <div className="space-y-4">
              <h3 className="font-heading font-semibold text-lg flex items-center gap-2">
                <Languages size={20} className="text-primary" />
                Langues
              </h3>
              {languages.map((l) => (
                <div key={l.lang}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{l.lang}</span>
                    <span className="text-muted-foreground">{l.level}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full gradient-bg rounded-full transition-all duration-1000"
                      style={{ width: isVisible ? `${l.percent}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills grid */}
          <div className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-300 ${isVisible ? "animate-fade-in-right" : "opacity-0"}`}>
            {skills.map((skill, i) => (
              <div
                key={skill.name}
                className="group bg-card rounded-xl p-5 border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`${skill.color} w-10 h-10 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <skill.icon size={20} className="text-primary-foreground" />
                </div>
                <span className="font-medium text-sm">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
