import { motion } from "framer-motion";

// Education Data and Experience Data
const journeyData = {
  education: [
    {
      year: "2024 - Present",
      institution: "Dharmapur Abdul Jabbar Collage",
      location: "Sundorgon, Gaibandha",
      title: "Bachelor of Social Science (BSS)",
      description:
        "Sonjoy Kumar successfully enrolled Bachelor Degree of Social Science is a National University of Bangladesh.",
    },
    {
      year: "2022 - 2023",
      institution: "Mauzamalibari Technical Collage",
      location: "Gaibandha",
      title: "Higher Secondary School Certificate (HSC)",
      description:
        "My (HSC) Higher Secondary Certificate, completed in 2023 from a reputed institution.",
    },
    {
      year: "2018 - 2019",
      institution: "Chhaparhati S. C. high school",
      location: "Sundorgon, Gaibandha",
      title: "Secondary School Certificate (SSC),",
      description:
        "My (SSC) Secondary School Certificate, completed in 2021 from a reputed institution.",
    },
  ],
  // experience: [
  //   {
  //     year: "2017 - 2019",
  //     institution: "Software Company",
  //     location: "Dhaka, Bangladesh",
  //     title: "Web Developer",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur, adipiscing elit. Modi aliquam soluta verae iure. Expedita quo aut delectus modi totam possimus.",
  //   },
  //   {
  //     year: "2015 - 2017",
  //     institution: "Software Startup",
  //     location: "Dhaka, Bangladesh",
  //     title: "Junior Developer - Startup",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur, adipiscing elit. Modi aliquam soluta verae iure. Expedita quo aut delectus modi totam possimus.",
  //   },
  //   {
  //     year: "2013 - 2015",
  //     institution: "Software Company",
  //     location: "Dhaka, Bangladesh",
  //     title: "Intern - Tech Firm",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur, adipiscing elit. Modi aliquam soluta verae iure. Expedita quo aut delectus modi totam possimus.",
  //   },
  // ],
};
function MyJourney() {
  return (
    <div
      id="education"
      className="border-b border-[#00adf155] bg-white px-6 text-gray-900 dark:bg-[#171D32] dark:text-white md:px-28"
    >
      <div className="mx-auto max-w-5xl rounded-lg pb-7 pt-10 text-white">
        <div className="heading">
          <motion.h1
            className="text-center font-inter text-3xl font-semibold text-[#00ABF1] dark:text-white"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            My{" "}
            <span className="text-gray-900 dark:text-[#00ABF1]">Journey</span>
          </motion.h1>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-10">
          <div className="">
            <motion.h3
              className="mb-4 font-outfit text-2xl font-semibold text-gray-900 dark:text-white"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
            >
              Education
            </motion.h3>
            {/* Education Data */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
            >
              {journeyData.education.map((item, index) => (
                <div className="mb-6 cursor-pointer" key={index}>
                  <div className="mb-2 flex justify-between">
                    <span className="font-medium text-blue-500">
                      {item.year}
                    </span>
                  </div>
                  <div className="h-auto rounded-lg border border-blue-500 p-4 shadow-sm md:h-40">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {item.institution}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {item.location}
                    </p>
                    <h4 className="text-md mt-1 font-semibold text-gray-600 dark:text-gray-300">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-base text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
          {/* <div className="">
            <h3 className="text-2xl font-semibold mb-4">Experience</h3>
            {journeyData.experience.map((item, index) => (
              <div className="mb-6 cursor-pointer" key={index}>
                <div className="flex justify-between mb-2">
                  <span className="text-blue-500 font-medium">{item.year}</span>
                </div>
                <div className="border border-blue-500 p-4 rounded-lg h-40 shadow-sm">
                  <h4 className="text-white text-lg font-semibold">
                    {item.institution}
                  </h4>
                  <p className="text-sm text-gray-300">{item.location}</p>
                  <h4 className="text-gray-300 text-md font-semibold mt-1">
                    {item.title}
                  </h4>

                  <p className="text-gray-400 text-sm mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default MyJourney;
