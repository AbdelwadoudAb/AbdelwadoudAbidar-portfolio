import { GraduationCap, Calendar } from "lucide-react";

interface EducationItem {
  degree: string;
  school: string;
  year: string;
  current?: boolean;
}

const educationItems: EducationItem[] = [
  {
    degree: "Licence Professionnelle Développement Informatique",
    school: "IFIAG Casablanca",
    year: "2025-2026",
    current: true,
  },
  {
    degree: "Diplôme National Supérieur en Développement Informatique",
    school: "IFIAG Casablanca",
    year: "2023-2025",
  },
  {
    degree: "Baccalauréat Sciences Physiques",
    school: "Lycée Majorelle, Casablanca",
    year: "2021-2022",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 relative bg-secondary/20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Mon <span className="gradient-text">Parcours</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />

            <div className="space-y-8">
              {educationItems.map((item, index) => (
                <div
                  key={item.degree}
                  className="relative pl-20"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-6 w-5 h-5 rounded-full border-4 ${item.current ? 'bg-primary border-primary animate-pulse-glow' : 'bg-card border-border'}`} />

                  <div className="glass-card p-6 hover:border-primary/30 transition-all duration-300">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      {item.current && (
                        <span className="px-3 py-1 text-xs font-semibold bg-primary/20 text-primary rounded-full">
                          En cours
                        </span>
                      )}
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <Calendar className="w-4 h-4" />
                        {item.year}
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="hidden sm:flex w-12 h-12 bg-primary/20 rounded-xl items-center justify-center shrink-0">
                        <GraduationCap className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">
                          {item.degree}
                        </h3>
                        <p className="text-muted-foreground">{item.school}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
