function extractSkills(resumeText) {

    const skillCategories = {

        "Programming Languages": [
            "Python",
            "Java",
            "C++",
            "C#",
            "JavaScript",
            "TypeScript",
            "PHP",
            "Ruby",
            "Go",
            "Swift",
            "Kotlin"
        ],

        "Web Development": [
            "HTML",
            "CSS",
            "Bootstrap",
            "Tailwind CSS",
            "React",
            "React.js",
            "Angular",
            "Vue.js",
            "Next.js",
            "Node.js",
            "Express",
            "Express.js",
            "Flask",
            "Django"
        ],

        "Frameworks": [
            "Frappe",
            "Frappe Framework",
            "Spring Boot",
            "Laravel"
        ],

        "Databases": [
            "MySQL",
            "MongoDB",
            "PostgreSQL",
            "SQLite",
            "Oracle",
            "SQL"
        ],

        "Version Control": [
            "Git",
            "GitHub",
            "GitLab"
        ],

        "Artificial Intelligence": [
            "Machine Learning",
            "Deep Learning",
            "Artificial Intelligence",
            "TensorFlow",
            "PyTorch",
            "Scikit-learn",
            "OpenCV",
            "Pandas",
            "NumPy",
            "Matplotlib"
        ],

        "Cloud": [
            "AWS",
            "Azure",
            "Google Cloud"
        ],

        "DevOps": [
            "Docker",
            "Kubernetes",
            "Jenkins"
        ],

        "Tools": [
            "VS Code",
            "Postman",
            "Jupyter",
            "Linux",
            "Chart.js"
        ],

        "Concepts": [
            "REST API",
            "REST APIs",
            "RESTful API",
            "GraphQL",
            "Data Structures",
            "Algorithms",
            "Operating Systems",
            "Computer Networks",
            "IoT",
            "Raspberry Pi",
            "Text-to-Speech",
            "TTS"
        ]

    };

    const detectedSkills = [];
    const categorizedSkills = {};

    const text = resumeText.toLowerCase();

    for (const category in skillCategories) {

        categorizedSkills[category] = [];

        skillCategories[category].forEach(skill => {

            const escapedSkill = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            const regex = new RegExp(`\\b${escapedSkill}\\b`, "i");

            if (regex.test(text)) {

                detectedSkills.push(skill);

                categorizedSkills[category].push(skill);

            }

        });

    }

    return {
        skills: [...new Set(detectedSkills)],
        categorizedSkills
    };

}

module.exports = extractSkills;