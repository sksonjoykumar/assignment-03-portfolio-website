import { motion } from "framer-motion";
import img4 from "../../assets/images/r1.png";

function About() {
  return (
    <div
      id="about"
      className="bg-white px-6 text-gray-900 dark:bg-[#1C2439] dark:text-white md:px-0"
    >
      <div className="py-10">
        <div className="heading">
          <motion.h1
            className="text-center font-inter text-3xl font-semibold text-[#00ABF1] dark:text-white md:text-4xl"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            About <span className="text-gray-900 dark:text-[#00ABF1]">Me</span>
          </motion.h1>
        </div>
        <motion.div
          className="profile mt-6 flex items-center justify-center"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img
            src={img4}
            alt="img"
            className="h-48 w-48 rounded-full border border-[#00ABF1] bg-gray-100 object-contain opacity-80 transition-all duration-300 hover:scale-105 hover:cursor-pointer hover:border-2 hover:opacity-90 dark:bg-[#212b448d] md:h-72 md:w-72"
          />
        </motion.div>
        <motion.div
          className="about-summary mt-5 flex items-center justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <p className="max-w-6xl text-center text-base leading-relaxed text-gray-600 dark:text-gray-300">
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
