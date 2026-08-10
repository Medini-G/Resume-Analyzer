import "./CareerInsights.css";

import {
  FaMoneyBillWave,
  FaChartLine,
  FaBullseye,
  FaRocket,
  FaIndustry,
} from "react-icons/fa";

import { motion } from "framer-motion";

function CareerInsights({ careerInsights = {} }) {
  const {
    salary = "Not Available",
    experience = "Entry Level",
    strength = "Good",
    hiringProbability = "Medium",
    industries = [],
  } = careerInsights;

  const cards = [
    {
      icon: <FaMoneyBillWave />,
      title: "Expected Salary",
      value: salary,
    },
    {
      icon: <FaChartLine />,
      title: "Experience Level",
      value: experience,
    },
    {
      icon: <FaBullseye />,
      title: "Resume Strength",
      value: strength,
    },
    {
      icon: <FaRocket />,
      title: "Hiring Probability",
      value: hiringProbability,
    },
  ];

  return (
    <motion.div
      className="career-insights"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: .6 }}
    >
      <h2>💼 AI Career Insights</h2>

      <div className="career-grid">

        {cards.map((card, index) => (

          <motion.div
            key={index}
            className="career-card"
            whileHover={{
              scale: 1.04,
              y: -5,
            }}
          >

            <div className="career-icon">
              {card.icon}
            </div>

            <h3>{card.title}</h3>

            <p>{card.value}</p>

          </motion.div>

        ))}

      </div>

      <div className="industry-card">

        <h3>

          <FaIndustry />

          Best Matching Industries

        </h3>

        {industries.length === 0 ? (

          <p>No industries detected.</p>

        ) : (

          <ul>

            {industries.map((industry, index) => (

              <li key={index}>
                {industry}
              </li>

            ))}

          </ul>

        )}

      </div>

    </motion.div>
  );
}

export default CareerInsights;