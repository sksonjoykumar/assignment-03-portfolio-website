import { motion } from 'framer-motion';
import { DiMongodb } from 'react-icons/di';
import {
  FaBootstrap,
  FaChrome,
  FaCss3Alt,
  FaFigma,
  FaGithub,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaReact,
} from 'react-icons/fa';
import { IoIosGitMerge } from 'react-icons/io';
import { RiNextjsFill } from 'react-icons/ri';
import {
  SiExpress,
  SiFirebase,
  SiNetlify,
  SiPostman,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVisualstudiocode,
  SiVitess,
} from 'react-icons/si';
import SkillBar from './SkillBar';

// Custom Vercel Icon as a fallback
const VercelIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="white"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2L22 20H2L12 2Z" />
  </svg>
);

// Skills Data with Default Icon Colors
const skills = {
  coding: [
    { name: 'JavaScript', icon: <FaJs className="text-yellow-500" /> },
    { name: 'React JS', icon: <FaReact className="text-blue-400" /> },
    { name: 'Next JS', icon: <RiNextjsFill className="text-gray-200" /> },
    { name: 'TypeScript', icon: <SiTypescript className="text-[#3178C6]" /> },
    { name: 'Node JS', icon: <FaNodeJs className="text-[#54A245]" /> },
    { name: 'Express JS', icon: <SiExpress className="text-gray-200" /> },
    { name: 'MongoDB ', icon: <DiMongodb className="text-[#55AD47]" /> },
    { name: 'ES6', icon: <FaJs className="text-yellow-500" /> },
    { name: 'OOP', icon: <FaNodeJs className="text-yellow-500" /> },
    { name: 'Redux', icon: <SiRedux color="#7A50BE" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-teal-400" /> },
    { name: 'HTML 5', icon: <FaHtml5 className="text-orange-600" /> },
    { name: 'CSS 3', icon: <FaCss3Alt className="text-blue-600" /> },
    { name: 'Bootstrap 5', icon: <FaBootstrap className="text-purple-600" /> },
  ],
  tools: [
    { name: 'Git', icon: <IoIosGitMerge color="#DF523C" /> },
    { name: 'GitHub', icon: <FaGithub className="text-gray-300" /> },
    { name: 'Postman', icon: <SiPostman className="text-[#FF713D]" /> },
    { name: 'Firebase', icon: <SiFirebase className="text-yellow-500" /> },
    { name: 'Figma', icon: <FaFigma className="text-pink-500" /> },
    { name: 'VS Code', icon: <SiVisualstudiocode className="text-blue-600" /> },
    { name: 'Chrome DevTools', icon: <FaChrome className="text-orange-600" /> },
    { name: 'Vite', icon: <SiVitess color="#6971FF" /> },
    {
      name: 'Vercel',
      icon: <SiVercel className="text-white" /> || <VercelIcon />,
    },
    { name: 'Netlify', icon: <SiNetlify className="text-teal-500" /> },
  ],
  professional: [
    { name: 'Web Design', icon: <FaHtml5 className="text-orange-600" /> },

    { name: 'Web Development', icon: <FaCss3Alt className="text-blue-600" /> },
    {
      name: 'Responsive Development',
      icon: <SiTailwindcss className="text-teal-400" />,
    },
    { name: 'UI/UX Design', icon: <FaFigma className="text-pink-500" /> },
  ],
};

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
