import { useNavigate } from "react-router-dom";
import {
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import "../App.css";

function AnalysisResults() {
  const navigate = useNavigate();
  const analysisData = JSON.parse(
  localStorage.getItem("resumeAnalysis")
);
const atsData = JSON.parse(
  localStorage.getItem("atsAnalysis")
);

const atsAnalysis = atsData?.ats_analysis
  ? JSON.parse(
      atsData.ats_analysis
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim()
    )
  : null;
const analysis = analysisData?.analysis
  ? JSON.parse(
      analysisData.analysis
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim()
    )
  : null;
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="dashboard-content results-page">

        <div className="results-header">
          <div>
            <h1>Resume Analysis Results</h1>
            <p>
              Here's how well your resume matches the selected job.
            </p>
          </div>

          <button className="reanalyze-button">
            Analyze Another Resume
          </button>
        </div>

        {/* Match Score */}
        <section className="score-card">

          <div className="score-circle">
            <div>
              <strong>{analysis?.match_score ?? 0}%</strong>
              <span>Match</span>
            </div>
          </div>

          <div className="score-info">
            <h2>
  {analysis?.match_score >= 80
    ? "Excellent Match!"
    : analysis?.match_score >= 60
    ? "Good Match!"
    : analysis?.match_score >= 40
    ? "Moderate Match"
    : "Needs Improvement"}
</h2>

<p>
  {analysis?.match_score >= 80
    ? "Your resume is highly aligned with this position."
    : analysis?.match_score >= 60
    ? "Your resume matches many of the requirements for this position."
    : analysis?.match_score >= 40
    ? "Your resume has some relevant skills, but there are several areas to improve."
    : "Your resume needs significant improvements to better match this position."}
</p>

            <p>
              Your resume is a strong match for this position.
              You have most of the required skills.
            </p>

            <div className="score-progress">
              <div className="score-progress-fill"></div>
            </div>

            <span className="score-label">
              Overall Resume Match
            </span>
          </div>

        </section>

        {/* Statistics */}
        <div className="result-stats">

          <div className="result-stat-card">
            <div className="stat-icon green">
              <CheckCircle size={21} />
            </div>

            <div>
              <strong>{analysis?.matched_skills?.length ?? 0}</strong>
              <span>Matched Skills</span>
            </div>
          </div>

          <div className="result-stat-card">
            <div className="stat-icon orange">
              <AlertCircle size={21} />
            </div>

            <div>
  <strong>{analysis?.missing_skills?.length ?? 0}</strong>
  <span>Missing Skills</span>
</div>
          </div>

          <div className="result-stat-card">
            <div className="stat-icon blue">
              <TrendingUp size={21} />
            </div>

            <div>
              <strong>{atsAnalysis?.ats_score ?? 0}%</strong>
<span>ATS Score</span>
            </div>
          </div>

        </div>

        <div className="results-grid">

          {/* Matched Skills */}
          <section className="result-card">
  <div className="result-card-heading">
    <h2>Matched Skills</h2>
    <span className="success-text">
      {analysis?.matched_skills?.length ?? 0} Skills
    </span>
  </div>

  <div className="skill-tags">
    {analysis?.matched_skills?.map((skill, index) => (
      <span key={index}>{skill}</span>
    ))}
  </div>
</section>

          {/* Missing Skills */}
          {/* Missing Skills */}
<section className="result-card">
  <div className="result-card-heading">
    <h2>Missing Skills</h2>
    <span className="warning-text">
      {analysis?.missing_skills?.length ?? 0} Skills
    </span>
  </div>

  <div className="missing-skills">
    {analysis?.missing_skills?.map((skill, index) => (
      <div key={index}>
        <AlertCircle size={17} />
        <span>{skill}</span>
      </div>
    ))}
  </div>
</section>

        </div>

{/* Strengths & Weaknesses */}
<div className="analysis-two-column">

  <section className="result-card">
    <div className="result-card-heading">
      <h2>Resume Strengths</h2>
    </div>

    <div className="analysis-list">
      {analysis?.strengths?.map((strength, index) => (
        <div key={index}>
          <span className="list-number">
            {index + 1}
          </span>
          <p>{strength}</p>
        </div>
      ))}
    </div>
  </section>

  <section className="result-card">
    <div className="result-card-heading">
      <h2>Areas to Improve</h2>
    </div>

    <div className="analysis-list">
      {analysis?.weaknesses?.map((weakness, index) => (
        <div key={index}>
          <span className="list-number">
            {index + 1}
          </span>
          <p>{weakness}</p>
        </div>
      ))}
    </div>
  </section>

</div>
        {/* Suggestions */}
        <section className="suggestions-card">

          <div className="suggestions-heading">
            <div className="suggestion-icon">
              <Lightbulb size={21} />
            </div>

            <section className="suggestions-section">
  <div className="section-heading">
    <h2>AI Resume Improvement Suggestions</h2>
    <p>
      Personalized suggestions based on your resume and job description.
    </p>
  </div>

  <div className="suggestions-list">
    {analysis?.suggestions?.map((suggestion, index) => (
      <div className="suggestion-item" key={index}>
        <span className="suggestion-number">
          {String(index + 1).padStart(2, "0")}
        </span>

        <p>{suggestion}</p>
      </div>
    ))}
  </div>
</section>
          </div>

          

          <button className="roadmap-button" onClick={() => navigate("/roadmap")}>
            View Skill Gap Roadmap
            <ArrowRight size={16} />
          </button>

        </section>

      </main>
    </div>
  );
}

export default AnalysisResults;