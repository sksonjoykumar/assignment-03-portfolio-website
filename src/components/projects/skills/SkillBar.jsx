function SkillBar({ skill, icon }) {
  return (
    <div className="mb-4 flex cursor-pointer items-center gap-3 transition-all duration-500 hover:scale-105">
      <span className="text-3xl">{icon}</span>
      <span className="font-medium">{skill}</span>
    </div>
  );
}

export default SkillBar;
