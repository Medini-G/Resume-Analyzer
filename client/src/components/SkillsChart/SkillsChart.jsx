import "./SkillsChart.css";
import {
  FaCode,
  FaDatabase,
  FaServer,
  FaTools,
  FaUsers,
} from "react-icons/fa";

function SkillsChart({
  skills = [],
  categorizedSkills = {},
}) {

  const categories = [
    {
      title: "Frontend",
      icon: <FaCode />,
      data: categorizedSkills.frontend || [],
    },
    {
      title: "Backend",
      icon: <FaServer />,
      data: categorizedSkills.backend || [],
    },
    {
      title: "Database",
      icon: <FaDatabase />,
      data: categorizedSkills.database || [],
    },
    {
      title: "Tools",
      icon: <FaTools />,
      data: categorizedSkills.tools || [],
    },
    {
      title: "Soft Skills",
      icon: <FaUsers />,
      data: categorizedSkills.softskills || [],
    },
  ];

  return (
    <div className="skills-container">

      <div className="skills-total">

        <h3>{skills.length}</h3>

        <p>Total Skills Detected</p>

      </div>

      <div className="skills-category-list">

        {categories.map((category, index) => {

          const percent =
            category.data.length === 0
              ? 0
              : Math.min(
                  category.data.length * 20,
                  100
                );

          return (

            <div
              className="category-card"
              key={index}
            >

              <div className="category-header">

                <span className="category-icon">
                  {category.icon}
                </span>

                <h4>{category.title}</h4>

              </div>

              <div className="progress-bar">

                <div
                  className="progress-fill"
                  style={{
                    width: `${percent}%`,
                  }}
                />

              </div>

              <span>{percent}%</span>

            </div>

          );

        })}

      </div>

      <div className="skill-tags">

        {skills.length === 0 ? (

          <p>No Skills Found</p>

        ) : (

          skills.map((skill, index) => (

            <span
              className="skill-tag"
              key={index}
            >
              {skill}
            </span>

          ))

        )}

      </div>

    </div>
  );

}

export default SkillsChart;