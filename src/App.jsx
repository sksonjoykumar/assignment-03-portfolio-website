import About from "./components/about/About";
import Banner from "./components/banner/Banner";
import Contact from "./components/contact/Contact";
import Navbar from "./components/navbar/Navbar";
import Projects from "./components/projects/Projects";
import Skills from "./components/projects/skills/Skills";
import MyJourney from "./components/social-media/my-journey/MyJourney";

function App() {
  return (
    <>
      <Navbar />
      <Banner />
      <About />
      <Skills />
      <Projects />
      <MyJourney />
      <Contact />
    </>
  );
}

export default App;
