import { useState } from "react";

import "./styles/App.css";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import ResumeUpload from "./components/ResumeUpload/ResumeUpload";
import Dashboard from "./components/dashboard/Dashboard";

function App() {

  const [resumeData, setResumeData] = useState(null);

  return (

    <div className="app">

      {/* ================= Navbar ================= */}

      <Navbar />

      {/* ================= Hero ================= */}

      <Hero />

      {/* ================= Resume Upload ================= */}

      <section id="analyzer">

        <ResumeUpload
          setResumeData={setResumeData}
        />

      </section>

      {/* ================= Dashboard ================= */}

      {resumeData && (

        <section id="dashboard">

          <Dashboard

            atsScore={
              resumeData?.atsScore ?? 0
            }

            jobMatch={
              resumeData?.jobMatch ?? {}
            }

            skills={
              resumeData?.skills ?? []
            }

            categorizedSkills={
              resumeData?.categorizedSkills ?? {}
            }

            suggestions={
              resumeData?.suggestions ?? []
            }

            jobRoles={
              resumeData?.jobRoles ?? []
            }

            sections={
              resumeData?.sections ?? {}
            }

          />

        </section>

      )}

    </div>

  );

}

export default App;