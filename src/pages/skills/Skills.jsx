import { motion } from 'framer-motion';
import SkillBar from './SkillBar';
import { skills } from './skillsData';
// Skills Component
function Skills() {
  return (
    <div id="skills" className="px-6 md:px-28 bg-[#171D32] text-white">
      <div className="pt-10 pb-7 border-b border-[#00adf155]">
        <div className="heading">
          <h1 className="text-center text-white font-inter font-semibold text-3xl">
            My <span className="text-[#00ABF1]">Skills</span>
          </h1>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-10 mt-8">
          {/* Coding Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-semibold mb-4">Coding Skills</h3>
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
            <h3 className="text-2xl font-semibold mb-4">Essential Tools</h3>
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
            <h3 className="text-2xl font-semibold mb-4">Professional Skills</h3>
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
