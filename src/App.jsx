import Wrapper from "./components/Wrapper";
import AboutMe from "./sections/AboutMe";
import Education from "./sections/Education";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Languages from "./sections/Languages";
import Philanthropy from "./sections/Philanthropy";
import Skills from "./sections/Skills";
import Work from "./sections/Work";

const App = () => {
  return (
    <Wrapper>
      <div className="flex flex-col gap-20 md:gap-28">
        <Hero />
        <AboutMe />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-12">
          <Work />
          <Education />
        </div>
        <Skills />
        <Languages />
        <Philanthropy />
        <Footer />
      </div>
    </Wrapper>
  );
};

export default App;
