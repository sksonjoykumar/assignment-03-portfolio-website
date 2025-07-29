import Banner from '../../components/banner/Banner';
import Navbar from '../../components/navbar/Navbar';
import Projects from '../../components/projects/Projects';
import About from '../about/About';
import Contact from '../contact/Contact';
import Education from '../my-journey/MyJourney';
import Skills from '../skills/Skills';

function Home() {
  return (
    <div id="home" className="">
      <Navbar />
      <Banner />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </div>
  );
}

export default Home;
