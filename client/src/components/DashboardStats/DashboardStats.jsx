import "./DashboardStats.css";
import {
  FaChartLine,
  FaBriefcase,
  FaTools,
  FaFileAlt,
  FaLightbulb,
} from "react-icons/fa";

function DashboardStats({
  atsScore = 0,
  jobMatch = {},
  skills = [],
  sections = {},
  suggestions = [],
}) {
  const stats = [
    {
      title: "ATS Score",
      value: `${atsScore}%`,
      icon: <FaChartLine />,
    },
    {
      title: "Job Match",
      value: `${jobMatch?.matchScore || 0}%`,
      icon: <FaBriefcase />,
    },
    {
      title: "Skills",
      value: skills.length,
      icon: <FaTools />,
    },
    {
      title: "Sections",
      value: Object.keys(sections).length,
      icon: <FaFileAlt />,
    },
    {
      title: "Suggestions",
      value: suggestions.length,
      icon: <FaLightbulb />,
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((item, index) => (
        <div className="stat-card" key={index}>
          <div className="stat-icon">
            {item.icon}
          </div>

          <h2>{item.value}</h2>

          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;