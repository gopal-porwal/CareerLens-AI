const skillsList = require("../dataset/skills.json");

const extractSkills = (text) => {
  const foundSkills = [];

  const lowerText = text.toLowerCase();

  skillsList.forEach((skill) => {
    if (lowerText.includes(skill.toLowerCase())) {
      foundSkills.push(skill);
    }
  });

  return foundSkills;
};

module.exports = extractSkills;