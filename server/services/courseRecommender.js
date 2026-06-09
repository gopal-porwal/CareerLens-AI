const courses = require("../dataset/courses.json");

const recommendCourses = (missingSkills) => {
  let recommendations = [];

  missingSkills.forEach((skill) => {
    if (courses[skill]) {
      recommendations.push({
        skill: skill,
        courses: courses[skill]
      });
    }
  });

  return recommendations;
};

module.exports = recommendCourses;