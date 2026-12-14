
import { useEffect, useState } from "react";
import {
  ShieldCheck,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  FileText,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../App.css";

function ATSChecker() {
  const navigate = useNavigate();

  const [latestResume, setLatestResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/resumes/latest/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("No resume found");
        }

        return response.json();
      })
      .then((data) => {
        setLatestResume(data);

        if (data.analysis_result) {
          localStorage.setItem(
            "resumeAnalysis",
            JSON.stringify({
              resume_id: data.resume_id,
              analysis: data.analysis_result,
            })
          );
        }

        if (data.ats_result) {
          localStorage.setItem(
            "atsAnalysis",
            JSON.stringify({
              resume_id: data.resume_id,
              ats_analysis: data.ats_result,
            })
          );
        }

        localStorage.setItem(
          "jobDescription",
          data.job_description || ""
        );
      })
      .catch((error) => {
        console.error("ATS Checker error:", error);
        setError(
          "Unable to load your latest resume. Please analyze a resume first."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  let atsAnalysis = null;

  try {
    if (latestResume?.ats_result) {
      atsAnalysis = JSON.parse(
        latestResume.ats_result
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim()
      );
    } else {
      const atsData = JSON.parse(
        localStorage.getItem("atsAnalysis") || "null"
      );

      if (atsData?.ats_analysis) {
        atsAnalysis = JSON.parse(
          atsData.ats_analysis
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim()
        );
      }
    }
  } catch (error) {
    console.error("ATS analysis parsing error:", error);
  }

  const score = atsAnalysis?.ats_score ?? 0;

  const matchedKeywords =
    atsAnalysis?.matched_keywords ?? [];

  const missingKeywords =
    atsAnalysis?.missing_keywords ?? [];

  const recommendations =
    atsAnalysis?.recommendations ?? [];

  const resumeId =
    latestResume?.resume_id ||
    JSON.parse(
      localStorage.getItem("resumeAnalysis") || "{}"
    )?.resume_id;

  const hasResume = Boolean(latestResume?.resume_id);

  const hasATSAnalysis =
    Boolean(latestResume?.ats_result) ||
    Boolean(
      JSON.parse(
        localStorage.getItem("atsAnalysis") || "null"
      )?.ats_analysis
    );

  const getTargetRole = () => {
    if (!latestResume?.job_description) {
      return "Selected job";
    }

    const firstLine = latestResume.job_description
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line.length > 0);

    return firstLine || "Selected job";
  };

  const targetRole = getTargetRole();

  const getScoreTitle = () => {
    if (score >= 80) {
      return "Excellent ATS Compatibility";
    }

    if (score >= 60) {
      return "Good ATS Compatibility";
    }

    if (score >= 40) {
      return "Moderate ATS Compatibility";
    }

    return "Needs Improvement";
  };

  const getScoreDescription = () => {
    if (score >= 80) {
      return "Your resume is highly compatible with Applicant Tracking Systems.";
    }

    if (score >= 60) {
      return "Your resume has good ATS compatibility, but there are a few areas you can improve.";
    }

    if (score >= 40) {
      return "Your resume has some ATS-friendly elements, but several areas need improvement.";
    }

    return "Your resume needs significant improvements to perform better with ATS systems.";
  };

  if (loading) {
    return (
      <div className="app-layout">
        <Sidebar />

        <main className="dashboard-content ats-page">
          <div className="ats-header">
            <div>
              <h1>ATS Resume Checker</h1>

              <p>
                Loading your latest ATS analysis...
              </p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  /*
   * No resume / backend unavailable
   */

  if (error && !latestResume) {
    return (
      <div className="app-layout">
        <Sidebar />

        <main className="dashboard-content ats-page">

          <div className="ats-header">
            <div>
              <h1>ATS Resume Checker</h1>

              <p>
                Check how well your resume performs with
                Applicant Tracking Systems.
              </p>
            </div>
          </div>

          <section className="ats-empty-state">

            <div className="ats-empty-icon">
              <FileText size={32} />
            </div>

            <h2>No Resume Available</h2>

            <p>
              Upload and analyze your resume first to
              check its ATS compatibility.
            </p>

            <button
              className="job-view-button"
              onClick={() => navigate("/analyze")}
            >
              Analyze Resume
              <ArrowRight size={14} />
            </button>

          </section>

        </main>
      </div>
    );
  }

  /*
   * Resume exists but ATS analysis hasn't been generated
   */

  if (hasResume && !hasATSAnalysis) {
    return (
      <div className="app-layout">
        <Sidebar />

        <main className="dashboard-content ats-page">

          <div className="ats-header">
            <div>
              <h1>ATS Resume Checker</h1>

              <p>
                Check how well your resume performs with
                Applicant Tracking Systems.
              </p>

              <p className="ats-target-role">
                Target role:{" "}
                <strong>{targetRole}</strong>
              </p>
            </div>
          </div>

          <section className="ats-empty-state">

            <div className="ats-empty-icon">
              <ShieldCheck size={32} />
            </div>

            <h2>ATS Analysis Not Available</h2>

            <p>
              Your resume has been uploaded, but an ATS
              analysis has not been generated yet.
            </p>

            <button
              className="job-view-button"
              onClick={() => navigate("/analyze")}
            >
              Analyze Resume
              <ArrowRight size={14} />
            </button>

          </section>

        </main>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="dashboard-content ats-page">

        <div className="ats-header">

          <div>
            <h1>ATS Resume Checker</h1>

            <p>
              Check how well your resume performs with Applicant Tracking
              Systems.
            </p>

            <p className="ats-target-role">
              Target role: <strong>{targetRole}</strong>
            </p>
          </div>

        </div>

        {/* ATS Score */}

        <section className="ats-score-card">

          <div className="ats-score-circle">

            <div>
              <strong>{score}%</strong>
              <span>ATS Score</span>
            </div>

          </div>

          <div className="ats-score-content">

            <h2>{getScoreTitle()}</h2>

            <p>
              {getScoreDescription()}
            </p>

            <div className="ats-progress">

              <div
                className="ats-progress-fill"
                style={{ width: `${score}%` }}
              ></div>

            </div>

            <div className="ats-score-range">
              <span>Needs Improvement</span>
              <span>Excellent</span>
            </div>

<div className="ats-score-details">
  <div>
    <span>Current Score</span>
    <strong>{score}%</strong>
  </div>

  <div>
    <span>Matched Keywords</span>
    <strong>{matchedKeywords.length}</strong>
  </div>

  <div>
    <span>Missing Keywords</span>
    <strong>{missingKeywords.length}</strong>
  </div>
</div>

          </div>

        </section>

        {/* Checks */}

        <section className="ats-checks-card">

          <div className="ats-section-heading">

            <div className="ats-heading-icon">
              <ShieldCheck size={20} />
            </div>

            <div>
              <h2>ATS Compatibility Check</h2>

              <p>
                Important elements checked in your resume
              </p>
            </div>

          </div>

<div className="ats-check-summary">
  <strong>
    {matchedKeywords.length} matched
  </strong>

  <span>•</span>

  <strong>
    {missingKeywords.length} missing
  </strong>

  <span>•</span>

  <strong>
    {recommendations.length} recommendations
  </strong>
</div>
          <div className="ats-check-list">

            {/* Matched Keywords */}

            <div className="ats-check-item">

              <div className="check-status success">
                <CheckCircle size={18} />
              </div>

              <div>
                <strong>Matched Keywords</strong>

                <p>
                  {matchedKeywords.length > 0
                    ? `${matchedKeywords.length} important job keywords were found in your resume.`
                    : "No important matching keywords were found."}
                </p>
              </div>

              <span className="check-label success-label">
                {matchedKeywords.length > 0
                  ? "Passed"
                  : "Review"}
              </span>

            </div>

            {/* Missing Keywords */}

            <div className="ats-check-item">

              <div className="check-status warning">
                <AlertTriangle size={18} />
              </div>

              <div>
                <strong>Missing Keywords</strong>

                <p>
                  {missingKeywords.length > 0
                    ? `${missingKeywords.length} important job-specific keywords are missing.`
                    : "No major missing keywords were identified."}
                </p>
              </div>

              <span className="check-label warning-label">
                {missingKeywords.length > 0
                  ? "Improve"
                  : "Passed"}
              </span>

            </div>

            {/* Resume Format */}

            <div className="ats-check-item">

              <div className="check-status success">
                <CheckCircle size={18} />
              </div>

              <div>
                <strong>Resume Format</strong>

                <p>
                  Your resume has been successfully processed by the
                  resume parser.
                </p>
              </div>

              <span className="check-label success-label">
                Passed
              </span>

            </div>

            {/* Keyword Optimization */}

            <div className="ats-check-item">

              <div
                className={`check-status ${
                  missingKeywords.length > 0
                    ? "warning"
                    : "success"
                }`}
              >
                {missingKeywords.length > 0 ? (
                  <AlertTriangle size={18} />
                ) : (
                  <CheckCircle size={18} />
                )}
              </div>

              <div>
                <strong>Keyword Optimization</strong>

                <p>
                  {missingKeywords.length > 0
                    ? "Some important job-specific keywords should be added to your resume."
                    : "Your resume contains the important keywords required for this job."}
                </p>
              </div>

              <span
                className={`check-label ${
                  missingKeywords.length > 0
                    ? "warning-label"
                    : "success-label"
                }`}
              >
                {missingKeywords.length > 0
                  ? "Improve"
                  : "Passed"}
              </span>

            </div>

            {/* Recommendations */}

            <div className="ats-check-item">

              <div className="check-status warning">
                <AlertTriangle size={18} />
              </div>

              <div>
                <strong>Resume Recommendations</strong>

                <p>
                  {recommendations.length > 0
                    ? `${recommendations.length} recommendations are available to improve your ATS score.`
                    : "No additional recommendations were generated."}
                </p>
              </div>

              <span className="check-label warning-label">
                {recommendations.length > 0
                  ? "Review"
                  : "Passed"}
              </span>

            </div>

          </div>

        </section>

        {/* Suggestions */}

        <section className="ats-suggestions-card">

          <div className="ats-section-heading">

            <div className="ats-heading-icon suggestion">
              <Lightbulb size={20} />
            </div>

            <div>
              <h2>How to Improve Your ATS Score</h2>

              <p>
                AI-generated recommendations based on your resume and
                selected job.
              </p>
            </div>

          </div>

          <div className="ats-suggestion-grid">

            {recommendations.length > 0 ? (
              recommendations.map((recommendation, index) => (
                <div
                  className="ats-suggestion"
                  key={index}
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3>
                      Recommendation {index + 1}
                    </h3>

                    <p>
                      {recommendation}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="ats-suggestion">

                <span>01</span>

                <div>
                  <h3>Keep your resume aligned</h3>

                  <p>
                    Continue matching your resume skills and experience
                    with the requirements of each job description.
                  </p>
                </div>

              </div>
            )}

          </div>

        </section>

        {/* Matched Keywords */}

        {matchedKeywords.length > 0 && (
          <section className="ats-suggestions-card">

            <div className="ats-section-heading">

              <div className="ats-heading-icon">
                <CheckCircle size={20} />
              </div>

              <div>
                <h2>Matched Keywords</h2>

                <p>
                  Important keywords found in your resume.
                </p>
              </div>

            </div>

            <div className="ats-suggestion-grid">

              {matchedKeywords.map((keyword, index) => (
             
<div
  className="ats-suggestion ats-keyword-matched"
  key={index}
>

                  <span>✓</span>

                  <div>
                    <h3>{keyword}</h3>

                    <p>
                      This keyword matches the selected job description.
                    </p>
                  </div>
                </div>
              ))}

            </div>

          </section>
        )}

        {/* Missing Keywords */}

        {missingKeywords.length > 0 && (
          <section className="ats-suggestions-card">

            <div className="ats-section-heading">

              <div className="ats-heading-icon suggestion">
                <AlertTriangle size={20} />
              </div>

              <div>
                <h2>Missing Keywords</h2>

                <p>
                  Important keywords that could improve your ATS score.
                </p>
              </div>

            </div>

            <div className="ats-suggestion-grid">

              {missingKeywords.map((keyword, index) => (
               
<div
  className="ats-suggestion ats-keyword-missing"
  key={index}
>
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3>{keyword}</h3>

                    <p>
                      Consider adding this keyword if you have relevant
                      experience or knowledge.
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </section>
        )}

        {/* Resume Info */}

        <div className="ats-resume-info">

          <FileText size={18} />

          <div>
            <strong>Current Resume</strong>

            <span>
              {resumeId
                ? `Resume ID: ${resumeId}`
                : "Resume uploaded"}
            </span>
          </div>

          <span className="ats-ready">
            Analysis Complete
          </span>

        </div>

      </main>
    </div>
  );
}

export default ATSChecker;