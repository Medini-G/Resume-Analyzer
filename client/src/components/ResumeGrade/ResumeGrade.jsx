import "./ResumeGrade.css";

import {
  FaAward,
  FaStar
} from "react-icons/fa";

function ResumeGrade({ score = 0 }) {

  const getGrade = () => {

    if (score >= 90)
      return {
        grade: "A+",
        color: "#22c55e",
        text: "Outstanding Resume"
      };

    if (score >= 80)
      return {
        grade: "A",
        color: "#16a34a",
        text: "Excellent Resume"
      };

    if (score >= 70)
      return {
        grade: "B",
        color: "#facc15",
        text: "Good Resume"
      };

    if (score >= 60)
      return {
        grade: "C",
        color: "#fb923c",
        text: "Average Resume"
      };

    return {
      grade: "D",
      color: "#ef4444",
      text: "Needs Improvement"
    };

  };

  const result = getGrade();

  return (

    <div className="grade-card">

      <FaAward
        className="grade-icon"
        style={{ color: result.color }}
      />

      <h2>Resume Grade</h2>

      <div
        className="grade-circle"
        style={{
          borderColor: result.color
        }}
      >
        {result.grade}
      </div>

      <h3
        style={{
          color: result.color
        }}
      >
        {result.text}
      </h3>

      <div className="stars">

        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />

      </div>

    </div>

  );

}

export default ResumeGrade;