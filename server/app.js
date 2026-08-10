const express = require("express");
const cors = require("cors");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const fs = require("fs");

const extractSkills = require("./utils/extractSkills");
const calculateATS = require("./utils/calculateATS");
const extractSections = require("./utils/extractSections");
const generateSuggestions = require("./utils/generateSuggestions");
const predictJobRole = require("./utils/predictJobRole");
const jobMatcher = require("./utils/jobMatcher");

const app = express();

// ----------------------------
// Middleware
// ----------------------------
app.use(cors());
app.use(express.json());

// ----------------------------
// Multer Configuration
// ----------------------------
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ----------------------------
// Home Route
// ----------------------------
app.get("/", (req, res) => {
  res.send("AI Resume Analyzer Backend Running");
});

// ----------------------------
// Analyze Resume
// ----------------------------
app.post("/analyze", upload.single("resume"), async (req, res) => {
  console.log("==================================");
  console.log("Analyze Request Received");
  console.log(req.file);
  console.log("==================================");

  try {

    // ----------------------------
    // Check uploaded file
    // ----------------------------
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No resume uploaded",
      });
    }

    // ----------------------------
    // Read PDF
    // ----------------------------
    const dataBuffer = fs.readFileSync(req.file.path);

    // ----------------------------
    // Extract PDF Text
    // ----------------------------
    const pdfData = await pdfParse(dataBuffer);

    const resumeText = pdfData.text || "";

    // ----------------------------
    // Job Description
    // ----------------------------
    const jobDescription = req.body.jobDescription || "";

    // ----------------------------
    // Validate Resume
    // ----------------------------
    if (!resumeText.trim()) {
      return res.status(400).json({
        success: false,
        message: "No text found in the uploaded PDF.",
      });
    }

    // ----------------------------
    // Extract Skills
    // ----------------------------
    const result = extractSkills(resumeText);

    const skills = result.skills;
    const categorizedSkills = result.categorizedSkills;

    // ----------------------------
    // ATS Score
    // ----------------------------
    const ats = calculateATS(resumeText, skills);

    // ----------------------------
    // Resume Sections
    // ----------------------------
    const sections = extractSections(resumeText);

    // ----------------------------
    // AI Suggestions
    // ----------------------------
    const suggestions = generateSuggestions(
      resumeText,
      skills,
      ats.score
    );

    // ----------------------------
    // Job Role Prediction
    // ----------------------------
    const jobRoles = predictJobRole(skills);

    // ----------------------------
    // Job Description Match
    // ----------------------------
    const jobMatch = jobMatcher(jobDescription, skills);

    // ----------------------------
    // Console Output
    // ----------------------------
    console.log("\n========== DETECTED SKILLS ==========");
    console.log(skills);

    console.log("\n====== CATEGORIZED SKILLS ======");
    console.log(categorizedSkills);

    console.log("\n========== ATS SCORE ==========");
    console.log(ats.score);

    console.log("\n========== EXTRACTED SECTIONS ==========");

    console.log("\nObjective:");
    console.log(sections.objective);

    console.log("\nEducation:");
    console.log(sections.education);

    console.log("\nExperience:");
    console.log(sections.experience);

    console.log("\nProjects:");
    console.log(sections.projects);

    console.log("\nCertifications:");
    console.log(sections.certifications);

    console.log("\n========== AI SUGGESTIONS ==========");
    console.log(suggestions);

    console.log("\n========== JOB ROLE PREDICTION ==========");
    console.table(jobRoles);

    console.log("\n========== JOB DESCRIPTION MATCH ==========");
    console.log("Match Score:", jobMatch.matchScore);
    console.log("Matched Skills:", jobMatch.matchedSkills);
    console.log("Missing Skills:", jobMatch.missingSkills);

    // ----------------------------
    // Send Response
    // ----------------------------
    res.json({
      success: true,
      message: "Resume analyzed successfully",

      filename: req.file.filename,

      resumeText,

      skills,

      categorizedSkills,

      atsScore: ats.score,

      sections,

      suggestions,

      jobRoles,

      jobMatch,
    });

  } catch (error) {

    console.error("\nAnalysis Error:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Analysis failed",
      error: error.message,
    });

  }
});

// ----------------------------
// Start Server
// ----------------------------
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});