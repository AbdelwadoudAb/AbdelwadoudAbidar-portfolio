import { User, Code, Target } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            À Propos de <span className="gradient-text">Moi</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="glass-card p-8 hover:scale-105 transition-transform duration-300">
            <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
              <User className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Qui suis-je ?</h3>
            <p className="text-muted-foreground leading-relaxed">
              Je m'appelle Abdelwadoud Abidar, développeur web full stack et étudiant en informatique.
            </p>
          </div>

          <div className="glass-card p-8 hover:scale-105 transition-transform duration-300">
            <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
              <Code className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Ma Passion</h3>
            <p className="text-muted-foreground leading-relaxed">
              Passionné par le développement web, je maîtrise les technologies modernes comme HTML, CSS, JavaScript et React.js.
            </p>
          </div>

          <div className="glass-card p-8 hover:scale-105 transition-transform duration-300">
            <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Mon Objectif</h3>
            <p className="text-muted-foreground leading-relaxed">
              Motivé, curieux et rigoureux, je cherche à intégrer une équipe dynamique afin de contribuer à des projets innovants.
            </p>
          </div>
        </div>

        <div className="glass-card p-8 lg:p-12 text-center max-w-4xl mx-auto">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Je m'appelle Abdelwadoud Abidar, développeur web full stack et étudiant en informatique.
            Passionné par le développement web, je maîtrise les technologies modernes comme HTML, CSS, JavaScript et React.js.
            Motivé, curieux et rigoureux, je cherche à intégrer une équipe dynamique afin de contribuer à des projets innovants et continuer à évoluer professionnellement.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
