import "./LoadingScreen.css";
import { FaRobot } from "react-icons/fa";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const steps = [
  "Uploading Resume",
  "Extracting Text",
  "Detecting Skills",
  "Calculating ATS Score",
  "Matching Job Description",
  "Generating AI Suggestions",
];

function LoadingScreen() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 600);

    return () => clearInterval(interval);
  }, []);

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="loading-overlay">
      <motion.div
        className="loading-card"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          animate={{
            rotate: [0, 10, -10, 10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
        >
          <FaRobot className="robot-icon" />
        </motion.div>

        <h2>AI Resume Analyzer</h2>

        <p>{steps[currentStep]}...</p>

        <div className="progress-bar">
          <motion.div
            className="progress-fill"
            animate={{
              width: `${progress}%`,
            }}
            transition={{
              duration: 0.5,
            }}
          />
        </div>

        <span className="progress-text">
          {Math.round(progress)}%
        </span>

        <div className="loading-steps">
          {steps.map((step, index) => (
            <p
              key={index}
              className={
                index <= currentStep
                  ? "completed"
                  : ""
              }
            >
              {index <= currentStep ? "✔" : "○"} {step}
            </p>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default LoadingScreen;