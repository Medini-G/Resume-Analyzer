import "./MissingSkills.css";

import {
  FaCheckCircle,
  FaTimesCircle
} from "react-icons/fa";

function MissingSkills({

    skills = [],

    jobDescription = ""

}){

    const words = jobDescription
        .toLowerCase()
        .split(/[\s,.\n]+/)
        .filter(Boolean);

    const matched = [];

    const missing = [];

    words.forEach(word=>{

        const exists = skills.some(

            skill=>

            skill.toLowerCase()===word

        );

        if(exists){

            if(!matched.includes(word))

                matched.push(word);

        }

        else{

            if(
                word.length>2 &&
                !missing.includes(word)
            ){

                missing.push(word);

            }

        }

    });

    return(

        <div className="missing-container">

            <div className="matched-box">

                <h2>

                    Matched Skills

                </h2>

                {

                    matched.length===0 ?

                    <p>No matched skills.</p>

                    :

                    matched.map((item,index)=>(

                        <div
                            className="skill-item matched"
                            key={index}
                        >

                            <FaCheckCircle/>

                            {item}

                        </div>

                    ))

                }

            </div>

            <div className="missing-box">

                <h2>

                    Missing Skills

                </h2>

                {

                    missing.length===0 ?

                    <p>No missing skills.</p>

                    :

                    missing.slice(0,12).map((item,index)=>(

                        <div
                            className="skill-item missing"
                            key={index}
                        >

                            <FaTimesCircle/>

                            {item}

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default MissingSkills;