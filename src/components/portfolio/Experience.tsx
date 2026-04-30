import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { GraduationCap } from "lucide-react";

const education = [
  {
    title: "Certificat Développeuse Web Fullstack",
    school: "École 241",
    period: "2023 – 2024",
    desc: "Formation intensive en développement web fullstack axée sur les technologies modernes et les meilleures pratiques de l'industrie.",
  },
  {
    title: "Licence en Informatique de Gestion",
    school: "Institut de Formation et de Management (IFIM)",
    period: "2020 – 2023",
    desc: "Fondamentaux de l'informatique, gestion de projet, bases de données, programmation.",
  },
];

export default function Experience() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="formation" className="py-24">
      <div ref={ref} className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
          <span className="text-sm font-semibold text-secondary uppercase tracking-widest">Parcours académique</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-2">
            <span className="gradient-text">Formation</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {education.map((edu, i) => (
            <div
              key={i}
              className={`bg-card border border-border rounded-xl p-6 hover:border-secondary/40 transition-all hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 duration-300 ${
                isVisible ? "animate-fade-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${0.2 + i * 0.15}s`, opacity: 0 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-secondary w-8 h-8 rounded-lg flex items-center justify-center">
                  <GraduationCap size={16} className="text-secondary-foreground" />
                </div>
                <span className="text-xs font-semibold text-secondary">{edu.period}</span>
              </div>
              <h3 className="font-heading font-bold">{edu.title}</h3>
              <p className="text-primary text-sm font-medium mb-2">{edu.school}</p>
              <p className="text-sm text-muted-foreground">{edu.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
