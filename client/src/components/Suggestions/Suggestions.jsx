import "./Suggestions.css";

import {
  FaLightbulb,
  FaArrowCircleUp,
  FaCheckCircle
} from "react-icons/fa";

function Suggestions({ suggestions = [] }) {

  return (

    <div className="suggestions-container">

      <h2>
        AI Suggestions
      </h2>

      {

        suggestions.length === 0 ? (

          <div className="empty-suggestion">

            <FaCheckCircle />

            <p>

              Excellent! Your resume looks good.

            </p>

          </div>

        ) : (

          suggestions.map((item, index) => (

            <div
              className="suggestion-card"
              key={index}
            >

              <div className="suggestion-icon">

                <FaLightbulb />

              </div>

              <div className="suggestion-content">

                <h3>

                  Recommendation {index + 1}

                </h3>

                <p>

                  {item}

                </p>

              </div>

              <div className="suggestion-arrow">

                <FaArrowCircleUp />

              </div>

            </div>

          ))

        )

      }

    </div>

  );

}

export default Suggestions;