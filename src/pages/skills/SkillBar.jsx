import React from "react";

function SkillBar({ skill, level }) {
  return (
    <div className="mb-4 hover:scale-105 transition-all duration-500 cursor-pointer">
      <div className="flex justify-between mb-1">
        <span className="text-white font-medium">{skill}</span>
        <span className="text-white font-medium">{level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div
          className="bg-blue-500 h-2.5 rounded-full"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );
}

export default SkillBar;
