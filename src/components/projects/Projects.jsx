import { motion } from "framer-motion";
import { useState } from "react";
import { data } from "./data";

function Projects() {
  const [showAll, setShowAll] = useState(false);

  const projectsToShow = showAll ? data : data.slice(0, 6);

  return (
    <div
      id="projects"
      className="d bg-white px-6 pb-4 text-gray-900 dark:bg-[#171D32] dark:text-white md:px-28"
    >
      <div className="pb-7 pt-10">
        <h1 className="text-center font-inter text-3xl font-semibold text-[#00ABF1] dark:text-white">
          My <span className="text-gray-900 dark:text-[#00ABF1]">Projects</span>
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {projectsToShow.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 * index }}
              className="rounded-md border border-[#00adf173] p-6 shadow-sm"
            >
              <img
                src={item.img}
                alt={item.title}
                className="cursor-pointer rounded-md border border-[#00ABF1] object-cover opacity-60 transition-all duration-300 hover:scale-105 hover:opacity-90"
              />
              <div className="mt-2">
                <h3 className="font-inter text-xl font-semibold text-[#00ABF1]">
                  {item.title}
                </h3>
                <h2 className="mt-1 font-inter font-semibold">Features</h2>
                <ul className="ml-4 mt-1 text-sm text-gray-600 dark:text-gray-300">
                  {Object.values(item.description).map((desc, i) => (
                    <li key={i} className="mt-1 list-disc">
                      {desc}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <p className="text-base font-semibold">
                    Technology:{" "}
                    <span className="text-sm font-normal text-gray-600 dark:text-gray-300">
                      {item.technology}
                    </span>
                  </p>
                </div>
                <div className="button mt-5 flex justify-between gap-4">
                  <a
                    href={item.demo}
                    target="_blank"
                    className="block rounded-md border border-[#00adf173] px-3 py-1.5 text-center text-base transition-all duration-300 hover:bg-[#00adf1ab] hover:text-white"
                  >
                    Live Demo
                  </a>
                  <a
                    href={item.sourceCode}
                    target="_blank"
                    className="block rounded-md border border-[#00adf173] px-3 py-1.5 text-center text-base transition-all duration-300 hover:bg-[#00adf1ab] hover:text-white"
                  >
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Toggle Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 text-center text-base"
        >
          <button
            onClick={() => setShowAll(!showAll)}
            className="rounded-3xl border border-[#00ABF1] px-10 py-2.5 transition-all duration-300 hover:bg-[#00ABF1] hover:text-white"
          >
            {showAll ? "Show Less" : "All Projects"}
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default Projects;
