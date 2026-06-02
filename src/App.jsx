import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { FeaturedSolutions } from "./components/FeaturedSolutions";
import { Education } from "./components/Education";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Highlights } from "./components/Highlights";
import { Languages } from "./components/Languages";
import { Certifications } from "./components/Certifications";
import { Footer } from "./components/Footer";

function App() {
    return (
        <main className="bg-slate-950 text-white min-h-screen">
          <Navbar />
          <Hero />
          <About />
          <Highlights />
          <Skills />
          <FeaturedSolutions />
          <Experience />
          <Education />
          <Languages />
          <Certifications />
          <Projects />
          <Contact />
          <Footer />
        </main>
    );
}

export default App;
