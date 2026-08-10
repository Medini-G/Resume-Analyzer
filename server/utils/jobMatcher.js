function jobMatcher(jobDescription, resumeSkills) {

    const jd = jobDescription.toLowerCase();

    // Master Skill List
    const allSkills = [
        "html",
        "css",
        "javascript",
        "react",
        "node.js",
        "express",
        "mongodb",
        "mysql",
        "sql",
        "python",
        "java",
        "c++",
        "typescript",
        "git",
        "github",
        "docker",
        "aws",
        "rest api",
        "machine learning",
        "deep learning",
        "tensorflow",
        "pytorch",
        "opencv",
        "pandas",
        "numpy",
        "power bi",
        "excel"
    ];

    // Skills required by Job Description
    const requiredSkills = [];

    allSkills.forEach(skill => {
        if (jd.includes(skill)) {
            requiredSkills.push(skill);
        }
    });

    // Matched Skills
    const matchedSkills = [];

    // Missing Skills
    const missingSkills = [];

    requiredSkills.forEach(skill => {

        const found = resumeSkills.some(
            s => s.toLowerCase() === skill
        );

        if(found){
            matchedSkills.push(skill);
        }
        else{
            missingSkills.push(skill);
        }

    });

    // Match Score
    let matchScore = 0;

    if(requiredSkills.length>0){
        matchScore = Math.round(
            (matchedSkills.length / requiredSkills.length) * 100
        );
    }

    return{

        matchScore,

        matchedSkills,

        missingSkills

    };

}

module.exports = jobMatcher;