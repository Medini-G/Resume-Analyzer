function calculateATS(resumeText, skills) {

    let score = 0;

    const breakdown = {
        Contact: 0,
        Objective: 0,
        Education: 0,
        Skills: 0,
        Projects: 0,
        Experience: 0,
        Certifications: 0
    };

    const text = resumeText.toLowerCase();

    // -------------------------
    // Contact Information (10)
    // -------------------------
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/;
    const phoneRegex = /\b(\+91[- ]?)?[6-9]\d{9}\b/;

    if (emailRegex.test(resumeText) && phoneRegex.test(resumeText)) {
        breakdown.Contact = 10;
    }

    // -------------------------
    // Career Objective (10)
    // -------------------------
    if (
        text.includes("career objective") ||
        text.includes("objective") ||
        text.includes("summary") ||
        text.includes("profile")
    ) {
        breakdown.Objective = 10;
    }

    // -------------------------
    // Education (15)
    // -------------------------
    if (
        text.includes("education") ||
        text.includes("b.e") ||
        text.includes("b.tech") ||
        text.includes("m.sc") ||
        text.includes("mca") ||
        text.includes("degree")
    ) {
        breakdown.Education = 15;
    }

    // -------------------------
    // Skills (20)
    // -------------------------
    breakdown.Skills = Math.min(skills.length * 2, 20);

    // -------------------------
    // Projects (20)
    // -------------------------
    if (
        text.includes("project") ||
        text.includes("projects")
    ) {
        breakdown.Projects = 20;
    }

    // -------------------------
    // Experience (15)
    // -------------------------
    if (
        text.includes("experience") ||
        text.includes("intern") ||
        text.includes("internship")
    ) {
        breakdown.Experience = 15;
    }

    // -------------------------
    // Certifications (10)
    // -------------------------
    if (
        text.includes("certification") ||
        text.includes("certifications") ||
        text.includes("coursera") ||
        text.includes("google")
    ) {
        breakdown.Certifications = 10;
    }

    // -------------------------
    // Total Score
    // -------------------------
    score = Object.values(breakdown).reduce((a, b) => a + b, 0);

    return {
        score,
        breakdown
    };
}

module.exports = calculateATS;