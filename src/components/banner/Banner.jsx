import { motion } from "framer-motion";
import img1 from "../../assets/images/pic-1.png";
import SocialMedia from "../social-media/SocialMedia";
import TextEffect from "../text-effect/TextEffect";

function Banner() {
  return (
    <div className="w-full bg-white px-6 text-gray-900 dark:bg-[#171D32] dark:text-white lg:px-24">
      <div className="flex justify-between pt-10 md:mx-10">
        <div className="my-5 text-center sm:text-center md:text-left lg:w-2/3">
          <motion.h1
            className="font-kaushan text-4xl font-bold text-[#FF014F] md:text-7xl"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TextEffect texts={["Hi I'm Sonjoy"]} />
          </motion.h1>
          <motion.h3
            className="mt-5 text-3xl font-semibold text-[#00ABF1]"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <TextEffect texts={["FrontEnd Developer!"]} />
          </motion.h3>
          <motion.p
            className="mt-4 max-w-xl text-base text-gray-800 dark:text-gray-300"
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
            className="mb-2 mt-10 rounded-3xl border border-none bg-[#00ABF1] px-6 py-1.5 font-inter text-base text-white outline-none transition-all duration-300 hover:scale-105 hover:opacity-85"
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
            {/* SocialMedia Component */}
            <SocialMedia />
          </motion.div>
        </div>
        <div className="md:w-2/4">
          <img
            src={img1}
            alt="images"
            className="hidden h-[440px] w-[600px] object-cover opacity-90 backdrop-blur-md hover:backdrop-blur-none dark:opacity-70 md:block"
          />
        </div>
      </div>
    </div>
  );
}

export default Banner;
