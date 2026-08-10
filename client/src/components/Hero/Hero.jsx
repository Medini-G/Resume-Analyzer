import "./Hero.css";

import {
    FaBrain,
    FaChartLine,
    FaFileAlt
} from "react-icons/fa";


import heroImage from "../../assets/hero.png";



function Hero(){


return (

<section className="hero-container">


    <div className="hero-content">


        <h1>

            AI Powered Resume Analyzer

        </h1>



        <p>

            Analyze your resume with Artificial Intelligence.
            Get ATS score, job matching,
            skill analysis and improvement suggestions.

        </p>




        <div className="hero-buttons">


            <button className="primary-btn">

                Analyze Resume

            </button>



            <button className="secondary-btn">

                View Dashboard

            </button>


        </div>





        <div className="hero-features">


            <div className="feature">


                <FaBrain/>


                <span>
                    AI Analysis
                </span>


            </div>



            <div className="feature">


                <FaChartLine/>


                <span>
                    ATS Score
                </span>


            </div>




            <div className="feature">


                <FaFileAlt/>


                <span>
                    Resume Report
                </span>


            </div>


        </div>



    </div>






    <div className="hero-image">


        <img

            src={heroImage}

            alt="AI Resume Analyzer"

        />


    </div>



</section>

);


}


export default Hero;