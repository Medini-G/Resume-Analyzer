import "./Dashboard.css";
import { motion } from "framer-motion";

import DashboardOverview from "../DashboardOverview/DashboardOverview";
import ATSCard from "../ATSCard/ATSCard";
import ResumeGrade from "../ResumeGrade/ResumeGrade";
import JobMatch from "../JobMatch/JobMatch";
import SkillsChart from "../SkillsChart/SkillsChart";
import ResumeSections from "../ResumeSections/ResumeSections";
import Suggestions from "../Suggestions/Suggestions";
import CareerInsights from "../CareerInsights/CareerInsights";
import DownloadReport from "../DownloadReport/DownloadReport";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

function Dashboard({
  atsScore = 0,
  skills = [],
  categorizedSkills = {},
  suggestions = [],
  jobRoles = [],
  sections = {},
  jobMatch = {},
}) {
  return (
    <div className="dashboard">

      {/* ================= Header ================= */}

      <motion.div
        className="dashboard-header"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <h1>AI Resume Analysis Dashboard</h1>

        <p>
          Your resume has been analyzed successfully.
          Review your ATS Score, Resume Grade,
          Job Match, Skills Analytics and
          AI-powered Suggestions.
        </p>
      </motion.div>

      {/* ================= Dashboard Overview ================= */}

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <DashboardOverview
          atsScore={atsScore}
          skills={skills}
          suggestions={suggestions}
          jobRoles={jobRoles}
        />
      </motion.div>

      {/* ================= Score Cards ================= */}

      <div className="score-grid">

        <motion.div
          className="dashboard-card"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <ATSCard score={atsScore} />
        </motion.div>

        <motion.div
          className="dashboard-card"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.35 }}
        >
          <ResumeGrade score={atsScore} />
        </motion.div>

        <motion.div
          className="dashboard-card"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
        >
          <JobMatch jobMatch={jobMatch} />
        </motion.div>

      </div>

      {/* ================= Skills Analytics ================= */}

      <motion.div
        className="dashboard-card"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.65 }}
      >

        <h2>Skills Analytics</h2>

        <SkillsChart
          skills={skills}
          categorizedSkills={categorizedSkills}
        />

      </motion.div>

      {/* ================= Recommended Job Roles ================= */}

      <motion.div
        className="dashboard-card"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.8 }}
      >

        <h2>Recommended Job Roles</h2>

        <div className="roles-grid">

          {jobRoles.length === 0 ? (

            <p>No recommended roles found.</p>

          ) : (

            jobRoles.map((role, index) => (

              <motion.div
                key={index}
                className="role-card"
                whileHover={{
                  scale: 1.02,
                  y: -4,
                }}
              >

                <div className="role-header">

                  <div className="role-icon">
                    💼
                  </div>

                  <div>

                    <h3>{role.role || role.name}</h3>

                    <span>AI Recommendation</span>

                  </div>

                </div>

                <div className="role-footer">

                  <span className="role-score">
                    Match Score: {role.score || role.match || 0}%
                  </span>

                </div>

              </motion.div>

            ))

          )}

        </div>

      </motion.div>

      {/* ================= Resume Sections ================= */}

      <motion.div
        className="dashboard-card"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.95 }}
      >

        <ResumeSections sections={sections} />

      </motion.div>

      {/* ================= AI Suggestions ================= */}

      <motion.div
        className="dashboard-card"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 1.1 }}
      >

        <Suggestions suggestions={suggestions} />

      </motion.div>

      {/* ================= Career Insights ================= */}

      <motion.div
        className="dashboard-card"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 1.25 }}
      >

        <CareerInsights
          careerInsights={{
            salary:
              atsScore >= 90
                ? "₹12 - ₹18 LPA"
                : atsScore >= 80
                ? "₹8 - ₹12 LPA"
                : atsScore >= 70
                ? "₹6 - ₹10 LPA"
                : "₹3 - ₹6 LPA",

            experience: "Entry Level",

            strength:
              atsScore >= 85
                ? "Excellent"
                : atsScore >= 70
                ? "Strong"
                : "Needs Improvement",

            hiringProbability:
              (jobMatch.matchScore || 0) >= 80
                ? "Very High"
                : (jobMatch.matchScore || 0) >= 60
                ? "High"
                : "Medium",

            industries: [
              "Software Development",
              "Web Development",
              "Artificial Intelligence",
              "Cloud Computing",
              "Data Analytics",
            ],
          }}
        />

      </motion.div>

      {/* ================= Download Report ================= */}

      <motion.div
        className="dashboard-card download-report-card"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 1.4 }}
      >

        <DownloadReport
          atsScore={atsScore}
          jobMatch={jobMatch}
          skills={skills}
          jobRoles={jobRoles}
          sections={sections}
          suggestions={suggestions}
        />

      </motion.div>

    </div>
  );
}

export default Dashboard;