import "./JobMatch.css";

import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function JobMatch({ jobMatch = {} }) {

  const score =
    jobMatch.matchScore ||
    jobMatch.score ||
    jobMatch.match ||
    0;

  const getStatus = () => {
    if (score >= 90) return "Excellent Match";
    if (score >= 80) return "Very Good Match";
    if (score >= 70) return "Good Match";
    if (score >= 60) return "Average Match";
    return "Low Match";
  };

  return (

    <div className="jobmatch-card">

      <h2>Job Match</h2>

      <div className="jobmatch-progress">

        <CircularProgressbar
          value={score}
          text={`${score}%`}
        />

      </div>

      <h3>{getStatus()}</h3>

      <p>
        Your resume matches the
        provided Job Description
        by <strong>{score}%</strong>.
      </p>

    </div>

  );

}

export default JobMatch;