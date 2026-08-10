function generateSuggestions(resumeText, skills, atsScore) {

    const suggestions = [];

    const text = resumeText.toLowerCase();

    // Convert detected skills to lowercase for comparison
    const skillSet = new Set(
        skills.map(skill => skill.toLowerCase())
    );

    // ----------------------------
    // ATS Score Suggestions
    // ----------------------------
    if (atsScore < 70) {
        suggestions.push(
            "Improve your resume by adding more technical skills and detailed project descriptions."
        );
    }

    if (atsScore >= 70 && atsScore < 85) {
        suggestions.push(
            "Increase ATS keywords relevant to your target job role."
        );
    }

    // ----------------------------
    // GitHub
    // ----------------------------
    if (!text.includes("github")) {
        suggestions.push("Add your GitHub profile link.");
    }

    // ----------------------------
    // LinkedIn
    // ----------------------------
    if (!text.includes("linkedin")) {
        suggestions.push("Include your LinkedIn profile.");
    }

    // ----------------------------
    // Projects
    // ----------------------------
    if (!text.includes("project")) {
        suggestions.push("Add academic or personal projects.");
    }

    // ----------------------------
    // Certifications
    // ----------------------------
    if (
        !text.includes("certification") &&
        !text.includes("certifications")
    ) {
        suggestions.push("Include relevant certifications.");
    }

    // ----------------------------
    // Recommended Skills
    // ----------------------------
    const recommendedSkills = [
        "Node.js",
        "Express.js",
        "TypeScript",
        "Docker",
        "AWS",
        "REST API",
        "MongoDB",
        "MySQL",
        "Git",
        "GitHub",
        "React",
        "Python",
        "Java"
    ];

    recommendedSkills.forEach(skill => {
        if (!skillSet.has(skill.toLowerCase())) {
            suggestions.push(`Consider learning ${skill}.`);
        }
    });

    // ----------------------------
    // Achievements
    // ----------------------------
    if (
        !text.includes("%") &&
        !text.includes("improved") &&
        !text.includes("increased") &&
        !text.includes("reduced") &&
        !text.includes("developed") &&
        !text.includes("implemented") &&
        !text.includes("built")
    ) {
        suggestions.push(
            "Add measurable achievements to strengthen your resume."
        );
    }

    // ----------------------------
    // Experience
    // ----------------------------
    if (
        !text.includes("experience") &&
        !text.includes("intern") &&
        !text.includes("internship")
    ) {
        suggestions.push(
            "Mention internships or work experience."
        );
    }

    // ----------------------------
    // Default
    // ----------------------------
    if (suggestions.length === 0) {
        suggestions.push(
            "Excellent resume! No major improvements detected."
        );
    }

    return suggestions;
}

module.exports = generateSuggestions;