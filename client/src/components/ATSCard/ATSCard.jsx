import "./ATSCard.css";

import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function ATSCard({ score = 0 }) {

  const getRemark = () => {

    if (score >= 90) return "Excellent";

    if (score >= 80) return "Very Good";

    if (score >= 70) return "Good";

    if (score >= 60) return "Average";

    return "Needs Improvement";

  };

  return (

    <div className="ats-card">

      <h2>ATS Score</h2>

      <div className="ats-progress">

        <CircularProgressbar
          value={score}
          text={`${score}%`}
        />

      </div>

      <h3>{getRemark()}</h3>

      <p>

        This score represents how well
        your resume matches ATS systems.

      </p>

    </div>

  );

}

export default ATSCard;