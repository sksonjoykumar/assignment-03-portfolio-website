import React from "react";
import TextEffect from "../text-effect/TextEffect";
import img1 from "../../assets/images/pic-1.png";
import SocialMedia from "../social-media/SocialMedia";
import { motion } from "framer-motion";

function Banner() {
  return (
    <div className="w-full text-white bg-[#171D32] px-6 lg:px-24">
      <div className=" flex justify-between md:mx-10  pt-10">
        <div className="lg:w-2/3 my-5 text-center sm:text-center md:text-left">
          <motion.h1
            className="text-4xl md:text-7xl font-bold font-kaushan text-[#FF014F]"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TextEffect texts={["Hi I'm Sonjoy"]} />
          </motion.h1>
          <motion.h3
            className=" text-3xl mt-5 text-[#00ABF1] font-semibold"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <TextEffect texts={["FrontEnd Developer!"]} />
          </motion.h3>
          <motion.p
            className="mt-4 text-base text-gray-300 max-w-xl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            I'm Sonjoy, a Front-End Web Developer passionate about crafting
            visually appealing, responsive, and user-friendly websites and
            applications.
          </motion.p>
          <motion.button
            type="button"
            className=" border-none outline-none mt-10 border mb-2 bg-[#00ABF1] rounded-3xl text-white text-base hover:opacity-85 duration-300 py-1.5 px-6 hover:scale-105 transition-all font-inter "
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <a href="/sonjoy.pdf" download="Sonjoy_Resume.pdf">
              Resume
            </a>
          </motion.button>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.95 }}
          >
            <SocialMedia />
          </motion.div>
        </div>
        <div className=" md:w-2/4">
          <img
            src={img1}
            alt="images"
            className="object-cover w-[600px] h-[440px]  hidden md:block opacity-70"
          />
        </div>
      </div>
    </div>
  );
}

export default Banner;
