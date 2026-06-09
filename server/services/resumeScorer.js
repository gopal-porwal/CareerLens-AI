const calculateScore = (skills, skillGap) => {
  let score = 0;

  // 🔹 Base score from number of skills
  score += skills.length * 5; // each skill = 5 points

  // 🔹 If skill gap exists
  if (skillGap && skillGap.requiredSkills) {
    const totalRequired = skillGap.requiredSkills.length;
    const matched = skillGap.requiredSkills.filter(skill =>
      skills.includes(skill)
    ).length;

    const matchScore = (matched / totalRequired) * 50; // max 50 points
    score += matchScore;
  }

  // 🔹 Deduct for missing skills
  if (skillGap && skillGap.missingSkills) {
    score -= skillGap.missingSkills.length * 5;
  }

  // 🔹 Limit score between 0–100
  score = Math.max(0, Math.min(100, Math.round(score)));

  return score;
};

module.exports = calculateScore;