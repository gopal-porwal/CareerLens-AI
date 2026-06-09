const parseResume = require("../services/resumeParser");
const extractSkills = require("../services/skillExtractor");
const analyzeSkillGap = require("../services/skillGapAnalyzer");
const recommendCourses = require("../services/courseRecommender");
const calculateScore = require("../services/resumeScorer");

exports.uploadResume = async (req, res) => {
  try {
    const file = req.file;
    const { role } = req.body;

    if (!file) {
      return res.status(400).json({
        message: "No file uploaded"
      });
    }

    // ✅ Cloudinary URL (important)
    const fileUrl = file.path;

    // 🔥 Step 1: Parse resume (from URL)
    const resumeText = await parseResume(fileUrl);

    // 🔥 Step 2: Extract skills
    const skills = extractSkills(resumeText);

    // 🔥 Step 3: Skill Gap Analysis
    let skillGap = null;
    let courseRecommendations = [];

    if (role) {
      skillGap = analyzeSkillGap(role, skills);

      // 🔥 Step 4: Course Recommendation
      if (skillGap && skillGap.missingSkills) {
        courseRecommendations = recommendCourses(skillGap.missingSkills);
      }
    }

    // 🔥 Step 5: Resume Score
    const score = calculateScore(skills, skillGap);

    // Clean text
    const cleanedText = resumeText.replace(/\n/g, " ");

    res.status(200).json({
      message: "Resume analyzed successfully",
      filename: file.filename,
      fileUrl: fileUrl, // ✅ Cloudinary URL added
      score: score,
      skills: skills,
      skillGap: skillGap,
      courses: courseRecommendations,
      textPreview: cleanedText.substring(0, 300)
    });

  } catch (error) {
    res.status(500).json({
      message: "Error processing resume",
      error: error.message
    });
  }
};