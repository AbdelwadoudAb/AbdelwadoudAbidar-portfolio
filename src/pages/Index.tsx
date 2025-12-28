import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Abdelwadoud Abidar | Développeur Web Full Stack</title>
        <meta
          name="description"
          content="Portfolio de Abdelwadoud Abidar, développeur web full stack passionné. Spécialisé en React, JavaScript, PHP et MySQL. Basé à Casablanca, Maroc."
        />
        <meta
          name="keywords"
          content="développeur web, full stack, React, JavaScript, PHP, Casablanca, Maroc"
        />
        <meta name="author" content="Abdelwadoud Abidar" />
        <link rel="canonical" href="/" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
