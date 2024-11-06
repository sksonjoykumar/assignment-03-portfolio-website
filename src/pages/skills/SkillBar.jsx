import React from 'react'

function SkillBar({ skill, icon }) {
  return (
    <div className="mb-4 hover:scale-105 transition-all duration-500 cursor-pointer flex items-center gap-3">
      <span className="text-3xl">{icon}</span>
      <span className="text-white font-medium">{skill}</span>
    </div>
  );
}

export default SkillBar
