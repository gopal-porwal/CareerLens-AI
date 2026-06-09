const jobRoles = require("../dataset/jobRoles.json");

const analyzeSkillGap = (role, resumeSkills) => {
  const roleKey = role.toLowerCase();

  const requiredSkills = jobRoles[roleKey];

  if (!requiredSkills) {
    return {
      error: "Invalid job role"
    };
  }

  const missingSkills = requiredSkills.filter(
    (skill) => !resumeSkills.includes(skill)
  );

  return {
    role: roleKey,
    requiredSkills,
    resumeSkills,
    missingSkills
  };
};

module.exports = analyzeSkillGap;