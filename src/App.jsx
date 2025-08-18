import About from "./components/about/About";
import Banner from "./components/banner/Banner";
import Navbar from "./components/navbar/Navbar";
import Projects from "./components/projects/Projects";
import Contact from "./pages/contact/Contact";
import MyJourney from "./pages/my-journey/MyJourney";
import Skills from "./pages/skills/Skills";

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
