import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaJs,
  FaBootstrap,
  FaGithub,
  FaFigma,
  FaChrome,
  FaNodeJs,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiFirebase,
  SiVisualstudiocode,
  SiNetlify,
  SiVercel,
  SiRedux,
  SiVitess,
} from "react-icons/si";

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
    { name: "HTML 5", icon: <FaHtml5 className="text-orange-600" /> },
    { name: "CSS 3", icon: <FaCss3Alt className="text-blue-600" /> },
    { name: "Bootstrap 5", icon: <FaBootstrap className="text-purple-600" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-500" /> },
    { name: "ES6", icon: <FaJs className="text-yellow-500" /> },
    { name: "OOP", icon: <FaNodeJs className="text-yellow-500" /> },
    { name: "React JS", icon: <FaReact className="text-blue-400" /> },
    { name: "Redux", icon: <SiRedux color="#7A50BE" /> },
  ],
  tools: [
    { name: "GitHub", icon: <FaGithub className="text-gray-300" /> },
    { name: "Firebase", icon: <SiFirebase className="text-yellow-500" /> },
    { name: "Figma", icon: <FaFigma className="text-pink-500" /> },
    { name: "VS Code", icon: <SiVisualstudiocode className="text-blue-600" /> },
    { name: "Chrome DevTools", icon: <FaChrome className="text-orange-600" /> },
    { name: "Vite", icon: <SiVitess color="#6971FF" /> },
    {
      name: "Vercel",
      icon: <SiVercel className="text-white" /> || <VercelIcon />,
    },
    { name: "Netlify", icon: <SiNetlify className="text-teal-500" /> },
  ],
  professional: [
    { name: "Web Design", icon: <FaHtml5 className="text-orange-600" /> },

    { name: "Web Development", icon: <FaCss3Alt className="text-blue-600" /> },
    {
      name: "Responsive Development",
      icon: <SiTailwindcss className="text-teal-400" />,
    },
    { name: "UI/UX Design", icon: <FaFigma className="text-pink-500" /> },
  ],
};

// SkillBar Component
function SkillBar({ skill, icon }) {
  return (
    <div className="mb-4 hover:scale-105 transition-all duration-500 cursor-pointer flex items-center gap-3">
      <span className="text-3xl">{icon}</span>
      <span className="text-white font-medium">{skill}</span>
    </div>
  );
}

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
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 mt-8">
          {/* Coding Skills Section */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Coding Skills</h3>
            {skills.coding.map((skill, index) => (
              <SkillBar key={index} skill={skill.name} icon={skill.icon} />
            ))}
          </div>

          {/* Essential Tools Section */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Essential Tools</h3>
            {skills.tools.map((skill, index) => (
              <SkillBar key={index} skill={skill.name} icon={skill.icon} />
            ))}
          </div>

          {/* Professional Skills Section */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Professional Skills</h3>
            {skills.professional.map((skill, index) => (
              <SkillBar key={index} skill={skill.name} icon={skill.icon} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;
