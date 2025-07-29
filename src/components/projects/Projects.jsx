
import { motion } from "framer-motion";
import { projectsData } from "./projectData";

function Projects() {
  return (
    <div id="projects" className="px-6 md:px-28 bg-[#171D32] text-white pb-4">
      <div className="pt-10 pb-7 ">
        <div className="heading">
          <h1 className="text-center text-white font-inter font-semibold text-3xl ">
            My <span className="text-[#00ABF1]">Projects</span>
          </h1>
        </div>
        <div className="grid gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10">
          {/* Project 1 */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {projectsData.ecommerceProject.map((item, index) => (
              <div
                key={index}
                className="border p-6 rounded-md shadow-sm border-[#00adf173]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-md object-cover hover:scale-105 cursor-pointer transition-all duration-300 opacity-60 hover:opacity-90"
                />
                <div className="mt-2">
                  <h3 className="text-xl font-inter font-semibold text-[#00ABF1]">
                    {item.title}
                  </h3>
                  <h2 className="font-semibold font-inter mt-1">Features</h2>
                  <ul className="text-sm mt-1 text-gray-300 ml-4">
                    <li className=" list-disc mt-1">{item.description.a}</li>
                    <li className=" list-disc mt-1">{item.description.b}</li>
                    <li className=" list-disc mt-1">{item.description.c}</li>
                    <li className=" list-disc mt-1">{item.description.d}</li>
                    <li className=" list-disc mt-1">{item.description.f}</li>
                  </ul>
                  <div className="button mt-5 flex gap-4 justify-between">
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.demo} target="blank">
                        Live Demo
                      </a>
                    </button>
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.sourceCode} target="blank">
                        Source Code
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Project 2 */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            {projectsData.blogProject.map((item, index) => (
              <div
                key={index}
                className="border p-6 rounded-md shadow-sm border-[#00adf173]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-md object-cover hover:scale-105 cursor-pointer transition-all duration-300 opacity-60 hover:opacity-90"
                />
                <div className="mt-2">
                  <h3 className="text-xl font-inter font-semibold text-[#00ABF1]">
                    {item.title}
                  </h3>
                  <h2 className="font-semibold font-inter mt-1">Features</h2>
                  <ul className="text-sm mt-1 text-gray-300 ml-4">
                    <li className=" list-disc mt-1">{item.description.a}</li>
                    <li className=" list-disc mt-1">{item.description.b}</li>
                    <li className=" list-disc mt-1">{item.description.c}</li>
                    <li className=" list-disc mt-1">{item.description.d}</li>
                  </ul>
                  <div className="button mt-5 flex gap-4 justify-between">
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.demo} target="blank">
                        Live Demo
                      </a>
                    </button>
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.sourceCode} target="blank">
                        Source Code
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Project 3 */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
          >
            {projectsData.cryptoTracker.map((item, index) => (
              <div
                key={index}
                className="border p-6 rounded-md shadow-sm border-[#00adf173]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-md object-cover hover:scale-105 cursor-pointer transition-all duration-300 opacity-60 hover:opacity-90"
                />
                <div className="mt-2">
                  <h3 className="text-xl font-inter font-semibold text-[#00ABF1]">
                    {item.title}
                  </h3>
                  <h2 className="font-semibold font-inter mt-1">Features</h2>
                  <ul className="text-sm mt-1 text-gray-300 ml-4">
                    <li className=" list-disc mt-1">{item.description.a}</li>
                    <li className=" list-disc mt-1">{item.description.b}</li>
                    <li className=" list-disc mt-1">{item.description.c}</li>
                    <li className=" list-disc mt-1">{item.description.d}</li>
                    <li className=" list-disc mt-1">{item.description.e}</li>
                  </ul>
                  <div className="button mt-5 flex gap-4 justify-between">
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.demo} target="blank">
                        Live Demo
                      </a>
                    </button>
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.sourceCode} target="blank">
                        Source Code
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
          {/* Project 4 */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
          >
            {projectsData.newsHub.map((item, index) => (
              <div
                key={index}
                className="border p-6 rounded-md shadow-sm border-[#00adf173]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-md object-cover hover:scale-105 cursor-pointer transition-all duration-300 opacity-60 hover:opacity-90"
                />
                <div className="mt-2">
                  <h3 className="text-xl font-inter font-semibold text-[#00ABF1]">
                    {item.title}
                  </h3>
                  <h2 className="font-semibold font-inter mt-1">Features</h2>
                  <ul className="text-sm mt-1 text-gray-300 ml-4">
                    <li className=" list-disc mt-1">{item.description.a}</li>
                    <li className=" list-disc mt-1">{item.description.b}</li>
                    <li className=" list-disc mt-1">{item.description.c}</li>
                    <li className=" list-disc mt-1">{item.description.d}</li>
                    <li className=" list-disc mt-1">{item.description.e}</li>
                  </ul>
                  <div className="button mt-5 flex gap-4 justify-between">
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.demo} target="blank">
                        Live Demo
                      </a>
                    </button>
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.sourceCode} target="blank">
                        Source Code
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Engineer Booking */}
          {/* Project 5 */}
          {/* <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
          >
            {projectsData.engineerBooking.map((item, index) => (
              <div
                key={index}
                className="border p-6 rounded-md shadow-sm border-[#00adf173]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-md object-cover hover:scale-105 cursor-pointer transition-all duration-300 opacity-60 hover:opacity-90"
                />
                <div className="mt-2">
                  <h3 className="text-xl font-inter font-semibold text-[#00ABF1]">
                    {item.title}
                  </h3>
                  <h2 className="font-semibold font-inter mt-1">Features</h2>
                  <ul className="text-sm mt-1 text-gray-300 ml-4">
                    <li className=" list-disc mt-1">{item.description.a}</li>
                    <li className=" list-disc mt-1">{item.description.b}</li>
                    <li className=" list-disc mt-1">{item.description.c}</li>
                    <li className=" list-disc mt-1">{item.description.d}</li>
                    <li className=" list-disc mt-1">{item.description.e}</li>
                  </ul>
                  <div className="button mt-5 flex gap-4 justify-between">
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.demo} target="blank">
                        Live Demo
                      </a>
                    </button>
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.sourceCode} target="blank">
                        Source Codef
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div> */}

          {/* Project 5 */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
          >
            {projectsData.softvence.map((item, index) => (
              <div
                key={index}
                className="border p-6 rounded-md shadow-sm border-[#00adf173]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-md object-cover hover:scale-105 cursor-pointer transition-all duration-300 opacity-60 hover:opacity-90"
                />
                <div className="mt-2">
                  <h3 className="text-xl font-inter font-semibold text-[#00ABF1]">
                    {item.title}
                  </h3>
                  <h2 className="font-semibold font-inter mt-1">Features</h2>
                  <ul className="text-sm mt-1 text-gray-300 ml-4">
                    <li className=" list-disc mt-1">{item.description.a}</li>
                    <li className=" list-disc mt-1">{item.description.b}</li>
                    <li className=" list-disc mt-1">{item.description.c}</li>
                    <li className=" list-disc mt-1">{item.description.d}</li>
                    <li className=" list-disc mt-1">{item.description.e}</li>
                    <li className=" list-disc mt-1">{item.description.f}</li>
                    <li className=" list-disc mt-1">{item.description.g}</li>
                    <li className=" list-disc mt-1">{item.description.h}</li>
                    <li className=" list-disc mt-1">{item.description.i}</li>
                    <li className=" list-disc mt-1">{item.description.j}</li>
                  </ul>
                  <div className="button mt-5 flex gap-4 justify-between">
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.demo} target="blank">
                        Live Demo
                      </a>
                    </button>
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.sourceCode} target="blank">
                        Source Code
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
          {/* Project 6 */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            {projectsData.travelProject.map((item, index) => (
              <div
                key={index}
                className="border p-6 rounded-md shadow-sm border-[#00adf173]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-md object-cover hover:scale-105 cursor-pointer transition-all duration-300 opacity-60 hover:opacity-90"
                />
                <div className="mt-2">
                  <h3 className="text-xl font-inter font-semibold text-[#00ABF1]">
                    {item.title}
                  </h3>
                  <h2 className="font-semibold font-inter mt-1">Features</h2>
                  <ul className="text-sm mt-1 text-gray-300 ml-4">
                    <li className=" list-disc mt-1">{item.description.a}</li>
                    <li className=" list-disc mt-1">{item.description.b}</li>
                    <li className=" list-disc mt-1">{item.description.c}</li>
                    <li className=" list-disc mt-1">{item.description.d}</li>
                  </ul>
                  <div className="button mt-5 flex gap-4 justify-between">
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.demo} target="blank">
                        Live Demo
                      </a>
                    </button>
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.sourceCode} target="blank">
                        Source Code
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Project 7 */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
          >
            {projectsData.coffeeShop.map((item, index) => (
              <div
                key={index}
                className="border p-6 rounded-md shadow-sm border-[#00adf173]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-md object-cover hover:scale-105 cursor-pointer transition-all duration-300 opacity-60 hover:opacity-90"
                />
                <div className="mt-2">
                  <h3 className="text-xl font-inter font-semibold text-[#00ABF1]">
                    {item.title}
                  </h3>
                  <h2 className="font-semibold font-inter mt-1">Features</h2>
                  <ul className="text-sm mt-1 text-gray-300 ml-4">
                    <li className=" list-disc mt-1">{item.description.a}</li>
                    <li className=" list-disc mt-1">{item.description.b}</li>
                    <li className=" list-disc mt-1">{item.description.c}</li>
                    <li className=" list-disc mt-1">{item.description.d}</li>
                    <li className=" list-disc mt-1">{item.description.e}</li>
                  </ul>
                  <div className="button mt-5 flex gap-4 justify-between">
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.demo} target="blank">
                        Live Demo
                      </a>
                    </button>
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.sourceCode} target="blank">
                        Source Code
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
          {/* Project 8 */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
          >
            {projectsData.netflixClone.map((item, index) => (
              <div
                key={index}
                className="border p-6 rounded-md shadow-sm border-[#00adf173]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-md object-cover hover:scale-105 cursor-pointer transition-all duration-300 opacity-60 hover:opacity-90"
                />
                <div className="mt-2">
                  <h3 className="text-xl font-inter font-semibold text-[#00ABF1]">
                    {item.title}
                  </h3>
                  <h2 className="font-semibold font-inter mt-1">Features</h2>
                  <ul className="text-sm mt-1 text-gray-300 ml-4">
                    <li className=" list-disc mt-1">{item.description.a}</li>
                    <li className=" list-disc mt-1">{item.description.b}</li>
                    <li className=" list-disc mt-1">{item.description.c}</li>
                    <li className=" list-disc mt-1">{item.description.d}</li>
                    <li className=" list-disc mt-1">{item.description.e}</li>
                  </ul>
                  <div className="button mt-5 flex gap-4 justify-between">
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.demo} target="blank">
                        Live Demo
                      </a>
                    </button>
                    <button
                      type="button"
                      className="border border-[#00adf173] text-base hover:bg-[#00adf1ab] transition-all duration-300 py-1.5 px-3 rounded-md"
                    >
                      <a href={item.sourceCode} target="blank">
                        Source Code
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
