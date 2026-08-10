import "./DownloadReport.css";
import jsPDF from "jspdf";
import { FaDownload } from "react-icons/fa";

function DownloadReport({
  atsScore = 0,
  jobMatch = {},
  skills = [],
  jobRoles = [],
  sections = {},
  suggestions = [],
}) {
  const getGrade = () => {
    if (atsScore >= 90) return "A+";
    if (atsScore >= 80) return "A";
    if (atsScore >= 70) return "B";
    if (atsScore >= 60) return "C";
    return "D";
  };

  const downloadPDF = () => {
    const doc = new jsPDF();

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // ==========================
    // PAGE 1 - COVER PAGE
    // ==========================

    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, pageWidth, 40, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);

    doc.text(
      "AI Resume Analyzer",
      pageWidth / 2,
      18,
      { align: "center" }
    );

    doc.setFontSize(13);

    doc.text(
      "Professional Resume Analysis Report",
      pageWidth / 2,
      30,
      { align: "center" }
    );

    doc.setTextColor(50);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);

    doc.text(
      `Generated : ${new Date().toLocaleString()}`,
      15,
      55
    );

    doc.line(15, 63, 195, 63);

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");

    doc.text("Analysis Summary", 15, 82);

    doc.setFontSize(13);
    doc.setFont("helvetica", "normal");

    doc.text(`ATS Score : ${atsScore}/100`, 20, 102);

    doc.text(`Resume Grade : ${getGrade()}`, 20, 118);

    doc.text(
      `Job Match : ${
        jobMatch.matchScore ||
        jobMatch.score ||
        jobMatch.match ||
        0
      }%`,
      20,
      134
    );

    doc.text(
      "This report is generated automatically by AI Resume Analyzer.",
      20,
      170
    );

    // ==========================
    // PAGE 2 - SKILLS
    // ==========================

    doc.addPage();

    doc.setFontSize(20);
    doc.setTextColor(37, 99, 235);
    doc.setFont("helvetica", "bold");

    doc.text("Detected Skills", 15, 20);

    let y = 35;

    doc.setTextColor(30);
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");

    if (skills.length === 0) {
      doc.text("No skills detected.", 20, y);
    } else {
      skills.forEach((skill) => {
        doc.text(`• ${skill}`, 20, y);
        y += 10;
      });
    }

    // ==========================
    // PAGE 3 - RESUME SECTIONS
    // ==========================

    doc.addPage();

    doc.setFontSize(20);
    doc.setTextColor(37, 99, 235);
    doc.setFont("helvetica", "bold");

    doc.text("Resume Sections", 15, 20);

    y = 35;

    const sectionList = Object.keys(sections);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(40);

    if (sectionList.length === 0) {
      doc.text("No resume sections detected.", 20, y);
    } else {
      sectionList.forEach((section) => {
        doc.text(`✓ ${section}`, 20, y);
        y += 10;
      });
    }

    // ==========================
    // PAGE 4 - JOB ROLES
    // ==========================

    doc.addPage();

    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(37, 99, 235);

    doc.text("Recommended Job Roles", 15, 20);

    y = 35;

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(40);

    if (jobRoles.length === 0) {
      doc.text("No recommended roles.", 20, y);
    } else {
      jobRoles.forEach((role) => {
        const roleName =
          typeof role === "string"
            ? role
            : role.role || role.name || "Unknown Role";

        const score =
          typeof role === "object"
            ? role.score || role.match || 0
            : 0;

        doc.text(
          `• ${roleName} (${score}%)`,
          20,
          y
        );

        y += 10;
      });
    }

    // ==========================
    // PAGE 5 - AI SUGGESTIONS
    // ==========================

    doc.addPage();

    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(37, 99, 235);

    doc.text("AI Suggestions", 15, 20);

    y = 35;

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(40);

    if (suggestions.length === 0) {
      doc.text("No suggestions available.", 20, y);
    } else {
      suggestions.forEach((item) => {
        const lines = doc.splitTextToSize(
          `• ${item}`,
          170
        );

        doc.text(lines, 20, y);

        y += lines.length * 8;
      });
    }

    // ==========================
    // PAGE NUMBERS
    // ==========================

    const totalPages = doc.getNumberOfPages();

    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);

      doc.setFontSize(10);
      doc.setTextColor(120);

      doc.text(
        `Page ${i} of ${totalPages}`,
        pageWidth / 2,
        pageHeight - 10,
        {
          align: "center",
        }
      );
    }

    doc.save("Resume_Analysis_Report.pdf");
  };

  return (
    <div className="download-report">
      <button
        className="download-btn"
        onClick={downloadPDF}
      >
        <FaDownload />
        <span>Download Report</span>
      </button>
    </div>
  );
}

export default DownloadReport;
