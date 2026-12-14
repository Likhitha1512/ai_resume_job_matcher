import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UploadCloud,
  FileText,
  X,
  Sparkles,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import "../App.css";

function AnalyzeResume() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFile = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const removeFile = () => {
    setFile(null);
  };

  const handleAnalyze = async () => {
    if (!file) {
      setMessage("Please select your resume first.");
      return;
    }

    if (!jobDescription.trim()) {
      setMessage("Please enter the job description.");
      return;
    }

    setUploading(true);
    setMessage("");

    const formData = new FormData();

    formData.append("file", file);
    formData.append("job_description", jobDescription);

    try {
      // Step 1: Upload resume
      const response = await fetch(
        "http://127.0.0.1:8000/api/resumes/upload/",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Upload failed.");
        return;
      }

      setMessage("Resume uploaded. Analyzing with AI...");

      const resumeId = data.resume_id;

      // Step 2: AI Resume Analysis
      const analysisResponse = await fetch(
        `http://127.0.0.1:8000/api/resumes/${resumeId}/analyze/`,
        {
          method: "POST",
        }
      );

      const analysisData = await analysisResponse.json();

      if (!analysisResponse.ok) {
        setMessage(
          analysisData.error || "AI analysis failed."
        );
        return;
      }

      console.log("AI Analysis:", analysisData);

      // Save AI analysis
      localStorage.setItem(
        "resumeAnalysis",
        JSON.stringify(analysisData)
      );
      localStorage.setItem(
  "jobDescription",
  jobDescription
);

      setMessage("AI analysis completed. Calculating ATS score...");

      // Step 3: ATS Analysis
      const atsResponse = await fetch(
        `http://127.0.0.1:8000/api/resumes/${resumeId}/ats/`,
        {
          method: "POST",
        }
      );

      const atsData = await atsResponse.json();

      if (!atsResponse.ok) {
        setMessage(
          atsData.error || "ATS analysis failed."
        );
        return;
      }

      console.log("ATS Analysis:", atsData);

      // Save ATS analysis
      localStorage.setItem(
        "atsAnalysis",
        JSON.stringify(atsData)
      );

      // Step 4: Go to results page
      navigate("/analysis-results");

    } catch (error) {
      console.error("Upload error:", error);
      setMessage("Could not connect to the backend.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="dashboard-content analyze-page">
        <div className="analyze-header">
          <div>
            <h1>Analyze Your Resume</h1>
            <p>
              Upload your resume and add a job description to see how well
              they match.
            </p>
          </div>
        </div>

        <div className="analyze-grid">

          {/* Resume Upload */}
          <section className="analyze-card">
            <div className="analyze-card-title">
              <div className="analyze-title-icon">
                <FileText size={20} />
              </div>

              <div>
                <h2>Upload Your Resume</h2>
                <p>PDF or DOCX files only</p>
              </div>
            </div>

            {!file ? (
              <label className="resume-upload-box">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFile}
                  hidden
                />

                <div className="upload-circle">
                  <UploadCloud size={26} />
                </div>

                <h3>Drag & drop your resume here</h3>

                <p>or</p>

                <span className="choose-file">
                  Choose File
                </span>

                <small>
                  Maximum file size: 5MB
                </small>
              </label>
            ) : (
              <div className="selected-file">
                <div className="selected-file-icon">
                  <FileText size={24} />
                </div>

                <div className="selected-file-info">
                  <strong>{file.name}</strong>

                  <span>
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                </div>

                <button
                  type="button"
                  onClick={removeFile}
                  className="remove-file"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </section>

          {/* Job Description */}
          <section className="analyze-card">
            <div className="analyze-card-title">
              <div className="analyze-title-icon">
                <Sparkles size={20} />
              </div>

              <div>
                <h2>Job Description</h2>
                <p>Paste the job description below</p>
              </div>
            </div>

            <textarea
              className="job-description"
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />

            <div className="character-count">
              {jobDescription.length} characters
            </div>
          </section>
        </div>

        <div className="analyze-action">
          <button
            className="analyze-button"
            onClick={handleAnalyze}
            disabled={uploading}
          >
            <Sparkles size={18} />

            {uploading
              ? "Analyzing..."
              : "Analyze Resume"}
          </button>

          {message && (
            <p style={{ marginTop: "12px" }}>
              {message}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

export default AnalyzeResume;