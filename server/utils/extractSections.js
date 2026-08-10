function extractSections(resumeText) {

    const text = resumeText.replace(/\r/g, "");

    function getSection(startKeywords, endKeywords) {

        const startRegex = new RegExp(
            `(${startKeywords.join("|")})`,
            "i"
        );

        const startMatch = text.match(startRegex);

        if (!startMatch) return "";

        const startIndex = startMatch.index;

        let endIndex = text.length;

        for (const keyword of endKeywords) {

            const regex = new RegExp(keyword, "i");

            const match = text.substring(startIndex + 1).match(regex);

            if (match) {

                const currentIndex =
                    startIndex + 1 + match.index;

                if (currentIndex < endIndex) {
                    endIndex = currentIndex;
                }

            }

        }

        return text
            .substring(startIndex, endIndex)
            .trim();

    }

    return {

        objective: getSection(
            ["CAREER OBJECTIVE", "OBJECTIVE", "SUMMARY"],
            [
                "EDUCATION",
                "WORK EXPERIENCE",
                "EXPERIENCE",
                "PROJECTS",
                "SKILLS",
                "CERTIFICATIONS"
            ]
        ),

        education: getSection(
            ["EDUCATION"],
            [
                "WORK EXPERIENCE",
                "EXPERIENCE",
                "PROJECTS",
                "SKILLS",
                "CERTIFICATIONS"
            ]
        ),

        experience: getSection(
            [
                "WORK EXPERIENCE",
                "EXPERIENCE",
                "INTERNSHIP"
            ],
            [
                "PROJECTS",
                "SKILLS",
                "CERTIFICATIONS"
            ]
        ),

        projects: getSection(
            [
                "PROJECTS"
            ],
            [
                "SKILLS",
                "CERTIFICATIONS"
            ]
        ),

        certifications: getSection(
            [
                "CERTIFICATIONS",
                "CERTIFICATES"
            ],
            [
                "$"
            ]
        )

    };

}

module.exports = extractSections;