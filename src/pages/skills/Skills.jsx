import React from "react";
import SkillBar from "./SkillBar";

// Skills Data
const skills = {
  coding: [
    {
      name: "HTML",
      level: 95,
    },
    {
      name: "CSS",
      level: 90,
    },
    {
      name: "Bootstrap",
      level: "80",
    },
    {
      name: "Tailwind CSS",
      level: "85",
    },
    {
      name: "JavaScript",
      level: "85",
    },
    {
      name: "React JS",
      level: "85",
    },
    {
      name: "JS ES6",
      level: "90",
    },
    {
      name: "OOP",
      level: "70",
    },
  ],
  tools: [
    {
      name: "Git",
      level: 90,
    },
    {
      name: "Github",
      level: 95,
    },
    {
      name: "Firebase",
      level: 50,
    },
    {
      name: "Figma",
      level: "80",
    },
    {
      name: "VS Code",
      level: "96",
    },
    {
      name: "Chrome DevTools",
      level: "95",
    },
    {
      name: "Vercel",
      level: "80",
    },
    {
      name: "Netlify",
      level: "85",
    },
  ],

  professional: [
    { name: "Web Design", level: 95 },
    { name: "Web Development", level: 67 },
    { name: "UI UX Design", level: 50 },
  ],
};

function Skills() {
  return (
    <div id="skills" className="px-6 md:px-28 bg-[#171D32] text-white ">
      <div className="pt-10 pb-7 border-b border-[#00adf155]">
        <div className="heading">
          <h1 className="text-center text-white font-inter font-semibold text-3xl ">
            My <span className="text-[#00ABF1]">Skills</span>
          </h1>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 mt-8">
          {/* Coding Skills Section */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Coding Skills</h3>

            {skills.coding.map((skill, index) => {
              return (
                <SkillBar key={index} skill={skill.name} level={skill.level} />
              );
            })}
          </div>

          {/* Essential Skills Section */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Essential Tools</h3>

            {skills.tools.map((skill, index) => {
              return (
                <SkillBar key={index} skill={skill.name} level={skill.level} />
              );
            })}
          </div>

          {/* Professional Skills Section */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Professional Skills</h3>

            {skills.professional.map((skill, index) => {
              return (
                <SkillBar key={index} skill={skill.name} level={skill.level} />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;
