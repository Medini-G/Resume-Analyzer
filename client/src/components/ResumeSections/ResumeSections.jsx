import "./ResumeSections.css";

import {
  FaUser,
  FaGraduationCap,
  FaBriefcase,
  FaCode,
  FaTools,
  FaProjectDiagram,
  FaCertificate,
  FaCheckCircle,
} from "react-icons/fa";


const icons = {
  contact: <FaUser />,
  education: <FaGraduationCap />,
  experience: <FaBriefcase />,
  skills: <FaCode />,
  projects: <FaProjectDiagram />,
  certifications: <FaCertificate />,
  tools: <FaTools />,
};


function ResumeSections({ sections = {} }) {

  const sectionList = Object.keys(sections);


  if (sectionList.length === 0) {

    return (
      <div className="empty-section">
        <h3>
          No resume sections detected.
        </h3>
      </div>
    );

  }


  return (

    <div className="sections-container">

      {sectionList.map((section, index) => (

        <div 
          className="section-card"
          key={index}
        >

          <div className="section-icon">

            {
              icons[section.toLowerCase()] || <FaTools />
            }

          </div>


          <div className="section-info">

            <h3>

              {
                section.charAt(0).toUpperCase() +
                section.slice(1)
              }

            </h3>

            <span>
              Detected
            </span>

          </div>


          <FaCheckCircle 
            className="section-status"
          />

        </div>

      ))}

    </div>

  );

}


export default ResumeSections;