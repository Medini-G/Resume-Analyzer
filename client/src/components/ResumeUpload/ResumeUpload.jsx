import "./ResumeUpload.css";
import { useState } from "react";
import axios from "axios";

import {
  FaCloudUploadAlt,
  FaFilePdf,
} from "react-icons/fa";

import LoadingScreen from "../LoadingScreen/LoadingScreen";

function ResumeUpload({ setResumeData }) {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [jobDescription, setJobDescription] = useState("");

  // ============================
  // File Validation
  // ============================

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      alert("Please upload only PDF files.");
      return;
    }

    setFile(selectedFile);
  };

  // ============================
  // Browse File
  // ============================

  const handleChange = (e) => {
    handleFile(e.target.files[0]);
  };

  // ============================
  // Drag & Drop
  // ============================

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();

    setDragActive(false);

    handleFile(e.dataTransfer.files[0]);
  };

  // ============================
  // Upload Resume
  // ============================

  const uploadResume = async () => {
    if (!file) {
      alert("Please upload your resume.");
      return;
    }

    if (!jobDescription.trim()) {
      alert("Please enter job description.");
      return;
    }

    setLoading(true);

    const formData = new FormData();

    formData.append("resume", file);
    formData.append("jobDescription", jobDescription);

    try {
      const response = await axios.post(
        "http://localhost:5000/analyze",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(
        "Backend Response:",
        JSON.stringify(response.data, null, 2)
      );

      setResumeData(response.data);
    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Backend server is not running.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <LoadingScreen />}

      <div className="upload-container">

        {/* Upload Box */}

        <div
          className={`drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <FaCloudUploadAlt className="upload-icon" />

          <h2>Upload Your Resume</h2>

          <p>Drag & Drop your PDF Resume here</p>

          <span>OR</span>

          <label className="browse-btn">
            Browse Resume

            <input
              type="file"
              accept=".pdf"
              hidden
              onChange={handleChange}
            />
          </label>
        </div>

        {/* File Preview */}

        {file && (
          <div className="file-card">
            <FaFilePdf className="pdf-icon" />

            <div>
              <h3>{file.name}</h3>

              <p>Ready for Analysis</p>
            </div>
          </div>
        )}

        {/* Job Description */}

        <div className="job-description">
          <h2>Job Description</h2>

          <textarea
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(e) =>
              setJobDescription(e.target.value)
            }
          />
        </div>

        {/* Analyze Button */}

        <button
          className="analyze-btn"
          onClick={uploadResume}
          disabled={loading}
        >
          {loading
            ? "Analyzing Resume..."
            : "Analyze Resume"}
        </button>
      </div>
    </>
  );
}

export default ResumeUpload;