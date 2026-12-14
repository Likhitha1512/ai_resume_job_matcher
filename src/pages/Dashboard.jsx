import { useEffect, useState } from "react";
import {
  UploadCloud,
  Star,
  BriefcaseBusiness,
  BarChart3,
  ArrowRight,
  FileText,
  Clock3,
  Target,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../App.css";

function Dashboard() {
  const navigate = useNavigate();

  const [latestResume, setLatestResume] = useState(null);
  const [loading, setLoading] = useState(true);

  /*
    Get saved profile information.
  */
  let savedProfile = null;

  try {
    const profileData = localStorage.getItem("userProfile");

    if (profileData) {
      savedProfile = JSON.parse(profileData);
    }
  } catch (error) {
    console.error("Failed to parse saved profile:", error);
  }

  /*
    Get user's name from Profile.
  */
  const userName =
    savedProfile?.fullName?.trim() || "Likhitha";

  /*
    Get first letter for profile circle.
  */
  const profileInitial =
    userName.charAt(0).toUpperCase();

  /*
    Fetch latest resume from backend.
  */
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
      })
      .catch((error) => {
        console.error("Dashboard error:", error);
        setLatestResume(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  /*
    Parse analysis result separately.
  */
  let analysis = null;

  try {
    if (latestResume?.analysis_result) {
      const cleanedAnalysis =
        latestResume.analysis_result
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

      analysis = JSON.parse(cleanedAnalysis);
    }
  } catch (error) {
    console.error(
      "Dashboard analysis parsing error:",
      error
    );
  }

  /*
    Parse ATS result separately.
  */
  let atsAnalysis = null;

  try {
    if (latestResume?.ats_result) {
      const cleanedATS =
        latestResume.ats_result
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

      atsAnalysis = JSON.parse(cleanedATS);
    }
  } catch (error) {
    console.error(
      "Dashboard ATS parsing error:",
      error
    );
  }

 const hasAnalysis =
  Boolean(latestResume?.analysis_result) &&
  Boolean(analysis);

const hasATSAnalysis =
  Boolean(latestResume?.ats_result) &&
  Boolean(atsAnalysis);

const matchScore =
  analysis?.match_score ?? 0;

const atsScore =
  atsAnalysis?.ats_score ?? 0;

const skillGaps =
  analysis?.missing_skills?.length ?? 0;

  /*
    Get target role.
    Profile target role has priority.
  */
  const getTargetRole = () => {
    if (savedProfile?.targetRole?.trim()) {
      return savedProfile.targetRole.trim();
    }

    if (!latestResume?.job_description) {
      return "No target role";
    }

    const firstLine =
      latestResume.job_description
        .split("\n")
        .map((line) => line.trim())
        .find((line) => line.length > 0);

    return firstLine || "No target role";
  };

  const targetRole = getTargetRole();

  /*
    Get uploaded file name.
  */
  const getFileName = () => {
    if (!latestResume?.file_name) {
      return "No resume uploaded";
    }

    return latestResume.file_name.replace(
      "resumes/",
      ""
    );
  };

  /*
    Format upload date.
  */
  const formatDate = () => {
    if (!latestResume?.uploaded_at) {
      return "No recent activity";
    }

    return new Date(
      latestResume.uploaded_at
    ).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  /*
    Open latest analysis results.
  */
  const openLatestResults = () => {
    if (!hasAnalysis) {
      navigate("/analyze");
      return;
    }

    localStorage.setItem(
      "resumeAnalysis",
      JSON.stringify({
        resume_id: latestResume.resume_id,
        analysis: latestResume.analysis_result,
      })
    );

    localStorage.setItem(
      "atsAnalysis",
      JSON.stringify({
        resume_id: latestResume.resume_id,
        ats_analysis:
          latestResume.ats_result || "",
      })
    );

    localStorage.setItem(
      "jobDescription",
      latestResume.job_description || ""
    );

    navigate("/analysis-results");
  };

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="dashboard-content">

        <header className="dashboard-header">

          <div>

           <h1>Welcome back, {userName}</h1>
<p className="dashboard-subtitle">
  Track your resume performance and discover opportunities that match your skills.
</p>

<div className="dashboard-status">
  <span className="dashboard-status-dot"></span>
  {hasAnalysis ? "Resume analysis is up to date" : "Resume analysis not available"}
</div>


            <p>
              Analyze your resume and find the best job match
            </p>

          </div>

          <div className="profile-circle-small">
            {profileInitial}
          </div>

        </header>

        <section className="dashboard-cards">

          <div
            className="dashboard-action-card"
            onClick={() => navigate("/analyze")}
          >
            <div className="action-icon upload">
              <UploadCloud size={23} />
            </div>

            <h3>Upload Resume</h3>

            <p>
              Check match score with any job description
            </p>
          </div>

          <div
            className="dashboard-action-card"
            onClick={() => navigate("/ats")}
          >
            <div className="action-icon ats">
              <Star size={23} />
            </div>

            <h3>ATS Checker</h3>

            <p>
              Make sure your resume passes ATS filters
            </p>
          </div>

          <div
            className="dashboard-action-card"
            onClick={() => navigate("/jobs")}
          >
            <div className="action-icon jobs">
              <BriefcaseBusiness size={23} />
            </div>

            <h3>Job Recommendations</h3>

            <p>
              Discover jobs that match your skills
            </p>
          </div>

          <div
            className="dashboard-action-card"
            onClick={() => navigate("/roadmap")}
          >
            <div className="action-icon skills">
              <BarChart3 size={23} />
            </div>

            <h3>Skill Gap Analysis</h3>

            <p>
              Know what to learn next
            </p>
          </div>

        </section>

        {/* Summary Stats */}

        {!loading && latestResume && hasAnalysis && (
          <section className="dashboard-stats">

            <div className="dashboard-stat-card">

              <div className="stat-icon">
                <Target size={20} />
              </div>

              <div>
                <span>Match Score</span>
               
<p className="dashboard-stat-help">
  Resume-job compatibility
</p>

              <strong>{hasAnalysis ? `${matchScore}%` : "--"}</strong>
              </div>

            </div>

            <div className="dashboard-stat-card">

              <div className="stat-icon">
                <CheckCircle2 size={20} />
              </div>

              <div>
                <span>ATS Score</span>

<p className="dashboard-stat-help">
  Applicant tracking compatibility
</p>

                <strong>
                  {hasATSAnalysis
                    ? `${atsScore}%`
                    : "Pending"}
                </strong>
              </div>

            </div>

            <div className="dashboard-stat-card">

              <div className="stat-icon">
                <AlertTriangle size={20} />
              </div>

              <div>
                <span>Skill Gaps</span>

<p className="dashboard-stat-help">
  Skills to improve for your target role
</p>

                <strong>
                  {skillGaps}
                </strong>
              </div>

            </div>

          </section>
        )}

        <section className="recent-section">

          <div className="section-heading">

            <div>

              <h2>
                Your Latest Analysis
              </h2>

              <p>
                {loading
                  ? "Loading your latest resume..."
                  : latestResume
                  ? targetRole
                  : "No analysis available yet"}
              </p>

            </div>

            <button
              onClick={() =>
                navigate("/history")
              }
            >
              View All
              <ArrowRight size={13} />
            </button>

          </div>

          {/* Loading */}

          {loading ? (

            <div className="recent-card">

              <p>
                Loading...
              </p>

            </div>

          ) : latestResume && hasAnalysis ? (

            /* Latest Analysis */

            <div className="recent-card">

              <div className="recent-file">

                <div className="file-icon">
                  <FileText size={18} />
                </div>

                <div>

                  <h3>
                    {getFileName()}
                  </h3>

                  <p>
                    <Clock3 size={11} />
                    Analyzed on {formatDate()}
                  </p>

                </div>

              </div>

              <div className="recent-score">

                <span>
                  {matchScore}% Match
                </span>

                <small>
                  ATS{" "}
                  {hasATSAnalysis
                    ? `${atsScore}%`
                    : "Pending"}
                </small>

              </div>

              <div className="completed-badge">
                Completed
              </div>

<div className="dashboard-result-status">
  <span className="dashboard-result-dot"></span>
  {hasAnalysis
    ? "Analysis available"
    : "Analysis required"}
</div>
              
<button
  className="history-view-button"
  onClick={() => {
    if (hasAnalysis) {
      openLatestResults();
    } else {
      navigate("/analyze");
    }
  }}
>
  {hasAnalysis ? "View Results" : "Analyze Resume"}
  <ArrowRight size={14} />
</button>

            </div>

          ) : latestResume ? (

            /* Resume Uploaded But Not Analyzed */

            <div className="recent-card">

              <div className="recent-file">

                <div className="file-icon">
                  <FileText size={18} />
                </div>

                <div>

                  <h3>
                    {getFileName()}
                  </h3>

                  <p>
                    Resume uploaded, but analysis is
                    not available yet.
                  </p>

                </div>

              </div>

              <button
                className="history-view-button"
                onClick={() =>
                  navigate("/analyze")
                }
              >
                Analyze Resume
                <ArrowRight size={14} />
              </button>

            </div>

          ) : (

            /* No Resume */

            <div className="recent-card">

              <div className="recent-file">

                <div className="file-icon">
                  <FileText size={18} />
                </div>

                <div>

                  <h3>
                    No resume analyzed yet
                  </h3>

                  <p>
                    Upload a resume to see your analysis here.
                  </p>

                </div>

              </div>

              <button
                className="history-view-button"
                onClick={() =>
                  navigate("/analyze")
                }
              >
                Analyze Resume
                <ArrowRight size={14} />
              </button>

            </div>

          )}

        </section>

      </main>

    </div>
  );
}

export default Dashboard;