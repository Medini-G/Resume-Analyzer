import "./DashboardOverview.css";

import {
  FaFileAlt,
  FaTools,
  FaLightbulb,
  FaBriefcase,
  FaBullseye
} from "react-icons/fa";

import { motion } from "framer-motion";

function DashboardOverview({

  atsScore=0,

  skills=[],

  suggestions=[],

  jobRoles=[]

}){

const cards=[

{

title:"Resume",

subtitle:"Uploaded",

value:"1",

icon:<FaFileAlt/>,

},

{

title:"Skills",

subtitle:"Found",

value:skills.length,

icon:<FaTools/>

},

{

title:"Suggestions",

subtitle:"Generated",

value:suggestions.length,

icon:<FaLightbulb/>

},

{

title:"Job Roles",

subtitle:"Matched",

value:jobRoles.length,

icon:<FaBriefcase/>

},

{

title:"ATS",

subtitle:"Score",

value:atsScore+"%",

icon:<FaBullseye/>

}

];

return(

<div className="overview-grid">

{

cards.map((item,index)=>(

<motion.div

key={index}

className="overview-card"

initial={{opacity:0,y:30}}

animate={{opacity:1,y:0}}

transition={{

delay:index*0.15,

duration:.5

}}

whileHover={{

scale:1.05

}}

>

<div className="overview-icon">

{item.icon}

</div>

<h3>

{item.title}

</h3>

<p>

{item.subtitle}

</p>

<h1>

{item.value}

</h1>

</motion.div>

))

}

</div>

);

}

export default DashboardOverview;