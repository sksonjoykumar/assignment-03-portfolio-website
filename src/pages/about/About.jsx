import React from "react";
import img4 from "../../assets/images/r1.png";
import { motion } from "framer-motion";


function About() {
  return (
    <div id="about" className="px-6 md:px-28 bg-[#1C2439]">
      <div className="py-10">
        <div className="heading">
          <motion.h1
            className="text-center text-white font-inter font-semibold text-3xl md:text-4xl"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            About <span className="text-[#00ABF1]">Me</span>
          </motion.h1>
        </div>
        <motion.div
          className="profile flex justify-center items-center mt-6"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img
            src={img4}
            alt="img"
            className="rounded-full h-48 w-48 md:h-72 md:w-72 object-contain border border-[#00ABF1] bg-[#212b448d] hover:cursor-pointer hover:border-2 hover:scale-105 transition-all duration-300 opacity-80 hover:opacity-90"
          />
        </motion.div>
        <motion.div
          className="about-summary mt-5 flex justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <p className="text-gray-300 text-base text-center leading-relaxed max-w-6xl">
            I'm Sonjoy, a Front-End Web Developer passionate about crafting
            visually appealing, responsive, and user-friendly websites and
            applications. With extensive experience in modern front-end
            technologies like React, HTML, CSS, and JavaScript, I focus on
            creating seamless, interactive user experiences. I specialize in
            building highly customizable personal websites and applications that
            meet individual client needs, ensuring high performance and
            scalability. I have a strong problem-solving mindset and a
            commitment to delivering top-notch solutions that enhance both
            functionality and design. My ability to integrate efficient state
            management, user authentication, and deployment strategies allows me
            to bring projects to life with precision and reliability. Whether
            working independently or collaborating with a team, I strive to
            deliver exceptional results that align with business goals and drive
            customer satisfaction.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default About;
