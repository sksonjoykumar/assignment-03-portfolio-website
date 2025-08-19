import { motion } from "framer-motion";
import SkillBar from "./SkillBar";
import { skills } from "./skillsData";
// Skills Component
function Skills() {
  return (
    <div
      id="skills"
      className="bg-white px-6 text-gray-900 dark:bg-[#171D32] dark:text-white md:px-28"
    >
      <div className="border-b border-[#00adf155] pb-7 pt-10">
        <div className="heading">
          <h1 className="text-center font-inter text-3xl font-semibold text-[#00ABF1] dark:text-white">
            My <span className="text-gray-900 dark:text-[#00ABF1]">Skills</span>
          </h1>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-3 md:gap-10">
          {/* Coding Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="mb-4 text-2xl font-semibold">Coding Skills</h3>
            {skills.coding.map((skill, index) => (
              <SkillBar key={index} skill={skill.name} icon={skill.icon} />
            ))}
          </motion.div>

          {/* Essential Tools Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3 className="mb-4 text-2xl font-semibold">Essential Tools</h3>
            {skills.tools.map((skill, index) => (
              <SkillBar key={index} skill={skill.name} icon={skill.icon} />
            ))}
          </motion.div>

          {/* Professional Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <h3 className="mb-4 text-2xl font-semibold">Professional Skills</h3>
            {skills.professional.map((skill, index) => (
              <SkillBar key={index} skill={skill.name} icon={skill.icon} />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Skills;
