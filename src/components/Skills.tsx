import { Code2, Server, Database, Wrench } from "lucide-react";

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Front-End",
    icon: <Code2 className="w-6 h-6" />,
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "React", level: 85 },
      { name: "JavaScript", level: 85 },
      { name: "WordPress", level: 75 },
    ],
  },
  {
    title: "Back-End",
    icon: <Server className="w-6 h-6" />,
    skills: [
      { name: "Laravel", level: 80 },
      { name: "PHP", level: 85 },
      { name: "Python", level: 70 },
    ],
  },
  {
    title: "Bases de Données",
    icon: <Database className="w-6 h-6" />,
    skills: [
      { name: "MySQL", level: 80 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    title: "Outils",
    icon: <Wrench className="w-6 h-6" />,
    skills: [
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code", level: 95 },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative bg-secondary/20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Mes <span className="gradient-text">Compétences</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="glass-card p-8 hover:border-primary/30 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-5">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-foreground font-medium">{skill.name}</span>
                      <span className="text-primary font-semibold">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
