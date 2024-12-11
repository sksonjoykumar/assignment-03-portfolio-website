import React from "react";
import project1 from "../../assets/images/shopping.png";
import project2 from "../../assets/images/writing.png";
import project3 from "../../assets/images/travel.png";
import project4 from "../../assets/images/coffee-shop.png";
import project5 from "../../assets/images/netflix.png";
import project6 from "../../assets/images/crypto.png";
import { motion } from "framer-motion";

const projectsData = {
  ecommerceProject: [
    {
      title: "Shopping",
      img: project1,
      description: {
        a: "Users can browse all the pages and search product easily.",
        b: "Users can add items to their cart, adjust quantities, and manage their orders efficiently.",
        c: "Registered users can manage their profiles, track orders, and save favorite products for later.",
        d: "A login and sign-up form for user authentication, ensuring secure access to personal accounts.",
        e: "Dynamic product pages with detailed information on each item.",
      },
      demo: "https://shopping-app-blue-one.vercel.app/",
      sourceCode: "https://github.com/sksonjoykumar/shopping-app",
    },
  ],
  blogProject: [
    {
      title: "Writing",
      img: project2,
      description: {
        a: "Secure sign-up and sign-in functionality using Firebase authentication.",
        b: "Users can create, update, and delete blogs. Each blog is associated with specific categories and tags.",
        c: "Firebase Firestore is used to store and retrieve blog data in real time, providing immediate updates as content is added or removed.",
        d: "Users can explore blogs based on categories and tags for an organized reading experience.",
        e: "Manages the application’s state, handling authentication, blog data, and more.",
      },
      demo: "https://react-blog-51950.web.app/",
      sourceCode: "https://github.com/sksonjoykumar/blog-app",
    },
  ],
  travelProject: [
    {
      title: "Travel",
      img: project3,
      description: {
        a: "A clean and responsive navigation bar that allows users to easily navigate through different sections of the app.",
        b: "A captivating hero section that grabs the attention of users with stunning visuals and an inspiring travel call-to-action.",
        c: "A curated list of travel places presented in an engaging and user-friendly format, making it easy for users to discover popular travel spots.",
        d: "A footer with essential information and links for quick access to social media, contact information, and more.",
      },
      demo: "https://travel-gilt-two.vercel.app/",
      sourceCode: "https://github.com/sksonjoykumar/travel",
    },
  ],
  coffeeShop: [
    {
      title: "Coffee Shop",
      img: project4,
      description: {
        a: "Sign in with Google using Firebase Authentication.",
        b: "View a range of coffee products with descriptions, pricing, and details.",
        c: "Add products to a cart, manage quantities, and view a total price summary.",
        d: "Optimized for mobile and desktop use, ensuring accessibility across devices.",
        e: "Implemented with React Router, including Scroll Restoration and a Not Found page for undefined routes.",
      },
      demo: "https://coffeeshopbd.vercel.app/",
      sourceCode: "https://github.com/sksonjoykumar/coffee-shopbd",
    },
  ],
  netflixClone: [
    {
      title: "Netflix Clone",
      img: project5,
      description: {
        a: "Firebase Authentication for seamless sign-up and login.",
        b: "Firestore Database to store user information",
        c: `Categories like "Popular on Netflix," "Blockbuster Movies," "Only on Netflix," etc., displayed as horizontal carousels.`,
        d: "Dedicated page to play movie trailers embedded via YouTube. and Displays information about the video, such as release date, name, and type.",
        e: "Fully responsive across all devices, ensuring a consistent user experience.",
      },
      demo: "https://netflix-clone-pi-murex.vercel.app/",
      sourceCode: "https://github.com/sksonjoykumar/netflix-clone",
    },
  ],
  cryptoTracker: [
    {
      title: "CryptoTracker",
      img: project6,
      description: {
        a: "Manages global state for cryptocurrency data, including coins, loading, errors, pagination, and search functionality.",
        b: "Uses the fetchData utility to fetch data from the CoinGecko API.",
        c: `Displays detailed information about a selected cryptocurrency.`,
        d: "Fetches and displays coin details and market charts for selected cryptocurrencies.",
        e: "Includes a description and a line chart showing market trends.",
      },
      demo: "https://crypto-tracker-je7oiydem-sonjoykumars-projects.vercel.app/",
      sourceCode: "https://github.com/sksonjoykumar/crypto-app",
    },
  ],
};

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

          {/* Project 5 */}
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
          {/* Project 6 */}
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
