import { ExternalLink, Folder } from "lucide-react";

interface Project {
  title: string;
  description: string;
  technologies: string[];
}

const projects: Project[] = [
  {
    title: "Cactus Jack – Site Web",
    description:
      "Développement d'un site web complet et responsive en HTML, CSS et JavaScript. Gestion du projet de la conception jusqu'au déploiement.",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "iGo – Application Mobile (Hackathon 2024)",
    description:
      "Présentation d'un concept d'application visant à améliorer la mobilité urbaine lors du Hackathon 2024.",
    technologies: ["UX/UI", "Presentation", "Team Work"],
  },
  {
    title: "Hotel Reservation Website",
    description:
      "Site web de réservation d'hôtel avec gestion des utilisateurs et des réservations.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Mes <span className="gradient-text">Projets</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="glass-card p-8 group hover:border-primary/30 hover:-translate-y-2 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center">
                  <Folder className="w-7 h-7 text-primary" />
                </div>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
