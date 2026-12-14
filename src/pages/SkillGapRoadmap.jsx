
import {
  CheckCircle2,
  ArrowRight,
  Target,
  Flag,
  Code2,
  Database,
  Server,
  Layers3,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../App.css";

function SkillGapRoadmap() {
  const navigate = useNavigate();

  // Get resume analysis from localStorage
  const analysisData = JSON.parse(
    localStorage.getItem("resumeAnalysis") || "null"
  );

  // Parse AI analysis safely
  let analysis = null;

  try {
    if (analysisData?.analysis) {
      const cleanedAnalysis = analysisData.analysis
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      analysis = JSON.parse(cleanedAnalysis);
    }
  } catch (error) {
    console.error("Analysis parsing error:", error);
  }

  // Check whether analysis is available
  const hasAnalysis = Boolean(analysis);

  // Skills from AI analysis
  const currentSkills = analysis?.matched_skills || [];
  const missingSkills = analysis?.missing_skills || [];

  // Get target role from the job description
  const jobDescription =
    localStorage.getItem("jobDescription") || "";

  const getTargetRole = () => {
    if (!jobDescription) {
      return "Your Target Role";
    }

    const firstLine = jobDescription
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line.length > 0);

    return firstLine || "Your Target Role";
  };

  const targetRole = getTargetRole();

  // Select an icon based on the skill
  const getSkillIcon = (skill) => {
    const skillName = skill.toLowerCase();

    if (
      skillName.includes("sql") ||
      skillName.includes("database") ||
      skillName.includes("mongodb") ||
      skillName.includes("mysql") ||
      skillName.includes("postgres")
    ) {
      return <Database size={17} />;
    }

    if (
      skillName.includes("api") ||
      skillName.includes("server") ||
      skillName.includes("node") ||
      skillName.includes("django") ||
      skillName.includes("flask") ||
      skillName.includes("spring")
    ) {
      return <Server size={17} />;
    }

    if (
      skillName.includes("docker") ||
      skillName.includes("cloud") ||
      skillName.includes("aws") ||
      skillName.includes("devops")
    ) {
      return <Layers3 size={17} />;
    }

    return <Code2 size={17} />;
  };

  /*
    Empty state when there is no resume analysis.
  */
  if (!hasAnalysis) {
    return (
      <div className="app-layout">

        <Sidebar />

        <main className="dashboard-content roadmap-page">

          <div className="roadmap-title">

            <div>
              <h1>Your Skill Roadmap</h1>

              <p>
                Personalized learning path to reach your dream role
              </p>
            </div>

          </div>

          <div className="roadmap-empty-state">

            <div className="roadmap-empty-icon">
              <FileText size={32} />
            </div>

            <h2>Analyze Your Resume First</h2>

            <p>
              Upload and analyze your resume to discover your
              current skills and identify the skills you need
              to learn for your target role.
            </p>

            <button
              className="start-learning-button"
              onClick={() => navigate("/analyze")}
            >
              Analyze Resume
              <ArrowRight size={16} />
            </button>

          </div>

        </main>

      </div>
    );
  }

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="dashboard-content roadmap-page">

        {/* Header */}

        <div className="roadmap-title">

          <div>
            <h1>Your Skill Roadmap</h1>

            <p>
              Personalized learning path to reach your dream role
            </p>
          </div>

        </div>

        {/* Main roadmap card */}

        <div className="skill-roadmap-card">

          {/* Left side */}

          <div className="roadmap-left">

            {/* Target Role */}

            <div className="target-role-box">

              <div className="roadmap-small-icon">
                <Target size={18} />
              </div>

              <div>
                <span>Your Target Role</span>

                <h2>{targetRole}</h2>
              </div>

            </div>

            {/* Current Skills */}

            <div className="current-skills-section">

              <h3>Your Current Skills</h3>

              <div className="current-skill-list">

                {currentSkills.length > 0 ? (

                  currentSkills.map((skill, index) => (

                    <div
                      className="current-skill"
                      key={index}
                    >
                      <CheckCircle2 size={17} />

                      <span>{skill}</span>
                    </div>

                  ))

                ) : (

                  <div className="current-skill">

                    <CheckCircle2 size={17} />

                    <span>
                      No matched skills available
                    </span>

                  </div>

                )}

              </div>

            </div>

            <button
              className="start-learning-button"
              onClick={() =>
                alert(
                  "Start learning feature will be added soon."
                )
              }
            >
              Start Learning

              <ArrowRight size={16} />

            </button>

          </div>

          {/* Right side */}

          <div className="next-skills-section">

            <div className="next-skills-heading">

              <div className="flag-icon">
                <Flag size={18} />
              </div>

              <h3>Next Skills to Learn</h3>

            </div>

            <div className="next-skill-list">

              {missingSkills.length > 0 ? (

                missingSkills.map((skill, index) => (

                  <div
                    className="next-skill-item"
                    key={index}
                  >

                    <span className="skill-number">
                      {index + 1}
                    </span>

                    <div className="skill-item-icon">
                      {getSkillIcon(skill)}
                    </div>

                    <span>{skill}</span>

                  </div>

                ))

              ) : (

                <div className="next-skill-item">

                  <span className="skill-number">
                    ✓
                  </span>

                  <div className="skill-item-icon">
                    <Target size={17} />
                  </div>

                  <span>
                    No major skill gaps found
                  </span>

                </div>

              )}

            </div>

          </div>

          {/* Decorative illustration */}

          <div className="roadmap-illustration">

            <div className="roadmap-mountain">

              <div className="mountain-step step-one"></div>

              <div className="mountain-step step-two"></div>

              <div className="mountain-step step-three"></div>

              <div className="roadmap-person">

                <div className="person-head"></div>

                <div className="person-body"></div>

              </div>

              <div className="roadmap-flag">

                <span></span>

                <div></div>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default SkillGapRoadmap;
