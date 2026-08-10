function predictJobRole(userSkills = []) {

    // Convert user skills to lowercase
    const skills = userSkills.map(skill => skill.toLowerCase());

    const jobRoles = [

        {
            role: "Frontend Developer",
            skills: {
                "html": 10,
                "css": 10,
                "javascript": 20,
                "react": 25,
                "typescript": 15,
                "git": 5,
                "github": 5,
                "rest api": 10
            }
        },

        {
            role: "Full Stack Developer",
            skills: {
                "html": 8,
                "css": 8,
                "javascript": 15,
                "react": 15,
                "node.js": 15,
                "express.js": 10,
                "mongodb": 10,
                "mysql": 8,
                "sql": 8,
                "git": 3
            }
        },

        {
            role: "Backend Developer",
            skills: {
                "node.js": 20,
                "express.js": 20,
                "mongodb": 15,
                "mysql": 15,
                "sql": 15,
                "rest api": 10,
                "git": 5
            }
        },

        {
            role: "Java Developer",
            skills: {
                "java": 40,
                "sql": 20,
                "mysql": 15,
                "git": 10,
                "github": 5,
                "rest api": 10
            }
        },

        {
            role: "Python Developer",
            skills: {
                "python": 40,
                "sql": 15,
                "mysql": 10,
                "pandas": 15,
                "git": 10,
                "github": 10
            }
        },

        {
            role: "AI / Machine Learning Engineer",
            skills: {
                "python": 20,
                "machine learning": 25,
                "pandas": 15,
                "opencv": 15,
                "numpy": 10,
                "tensorflow": 10,
                "pytorch": 5
            }
        },

        {
            role: "Data Analyst",
            skills: {
                "python": 20,
                "sql": 20,
                "mysql": 10,
                "pandas": 20,
                "excel": 15,
                "power bi": 15
            }
        },

        {
            role: "Data Scientist",
            skills: {
                "python": 20,
                "machine learning": 20,
                "pandas": 15,
                "numpy": 15,
                "sql": 10,
                "tensorflow": 10,
                "statistics": 10
            }
        },

        {
            role: "DevOps Engineer",
            skills: {
                "docker": 20,
                "kubernetes": 20,
                "aws": 20,
                "linux": 15,
                "git": 10,
                "jenkins": 15
            }
        },

        {
            role: "Cloud Engineer",
            skills: {
                "aws": 30,
                "azure": 20,
                "docker": 15,
                "linux": 15,
                "terraform": 20
            }
        },

        {
            role: "Mobile App Developer",
            skills: {
                "flutter": 30,
                "dart": 25,
                "firebase": 20,
                "rest api": 15,
                "git": 10
            }
        },

        {
            role: "Cybersecurity Analyst",
            skills: {
                "network security": 25,
                "linux": 15,
                "python": 15,
                "cybersecurity": 25,
                "wireshark": 20
            }
        }

    ];

    const predictions = [];

    jobRoles.forEach(job => {

        let totalWeight = 0;
        let matchedWeight = 0;

        const matchedSkills = [];
        const missingSkills = [];

        Object.entries(job.skills).forEach(([skill, weight]) => {

            totalWeight += weight;

            if (skills.includes(skill)) {
                matchedWeight += weight;
                matchedSkills.push(skill);
            } else {
                missingSkills.push(skill);
            }

        });

        let score = Math.round((matchedWeight / totalWeight) * 100);

        if (score > 100) score = 100;

        predictions.push({

            role: job.role,

            score,

            matchedSkills,

            missingSkills

        });

    });

    predictions.sort((a, b) => b.score - a.score);

    return predictions;

}

module.exports = predictJobRole;