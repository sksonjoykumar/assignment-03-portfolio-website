import React from "react";
import Navbar from "../../components/navbar/Navbar";
import Banner from "../../components/banner/Banner";
import About from "../about/About";
import Skills from "../skills/Skills";
import Education from "../my-journey/MyJourney";
import Projects from "../../components/projects/Projects";
import Contact from "../contact/Contact";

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
