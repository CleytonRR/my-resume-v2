import "./App.css";
import AboutSection from "./Component/AboutSection";
import Footer from "./Component/Footer";
import Header from "./Component/Header";
import ProjectsSection from "./Component/ProjectsSection";
import { profile, projects } from "./Component/data";

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <Header />

      <main>
        <AboutSection profile={profile} />
        <ProjectsSection projects={projects} />
      </main>

      <Footer currentYear={currentYear} />
    </>
  );
}

export default App;
