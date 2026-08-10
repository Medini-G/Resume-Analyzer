import "./Navbar.css";

import {
    FaRobot,
    FaChartLine,
    FaFileAlt
} from "react-icons/fa";


function Navbar(){

return (

<nav className="navbar">


    <div className="logo">


        <FaRobot className="logo-icon"/>


        <span>
            ResumeAI
        </span>


    </div>




    <div className="nav-links">


        <a href="#home">
            Home
        </a>


        <a href="#analyzer">
            Analyzer
        </a>


        <a href="#dashboard">
            Dashboard
        </a>


        <a href="#report">
            Reports
        </a>


    </div>




    <button className="nav-btn">


        <FaChartLine/>


        Analyze Resume


    </button>



</nav>

);


}


export default Navbar;