
import { useState } from "react";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Clock3,
  Star,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../App.css";

function JobRecommendations() {
  const navigate = useNavigate();

const [searchTerm, setSearchTerm] = useState("");
const [locationFilter, setLocationFilter] = useState("All");
const [experienceFilter, setExperienceFilter] = useState("All");

  /*
    Read the latest AI resume analysis
    from localStorage.
  */
  const analysisData = JSON.parse(
    localStorage.getItem("resumeAnalysis") || "null"
  );

  /*
    Safely parse AI analysis.
  */
  let analysis = null;

  try {
    if (analysisData?.analysis) {
      analysis = JSON.parse(
        analysisData.analysis
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim()
      );
    }
  } catch (error) {
    console.error("Failed to parse resume analysis:", error);
  }

  /*
    Skills obtained from AI analysis.
  */
  const matchedSkills = analysis?.matched_skills || [];
  const missingSkills = analysis?.missing_skills || [];

  /*
    Get job description.
  */
  const jobDescription =
    localStorage.getItem("jobDescription") || "";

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
    Determine target role.

    Priority:
    1. Profile target role
    2. Job description
    3. Software Engineer
  */
  const getTargetRole = () => {
    if (savedProfile?.targetRole?.trim()) {
      return savedProfile.targetRole.trim();
    }

    if (jobDescription.trim()) {
      const firstLine = jobDescription
        .split("\n")
        .map((line) => line.trim())
        .find((line) => line.length > 0);

      if (firstLine) {
        return firstLine;
      }
    }

    return "Software Engineer";
  };

  const targetRole = getTargetRole();

  /*
    Generate related job roles based
    on analyzed skills.
  */
  const getRelatedRoles = () => {
    const skillText = [
      ...matchedSkills,
      ...missingSkills,
    ]
      .join(" ")
      .toLowerCase();

    const roles = [];

    roles.push(targetRole);

    /*
      Frontend / React skills.
    */
    if (
      skillText.includes("react") ||
      skillText.includes("javascript") ||
      skillText.includes("html") ||
      skillText.includes("css") ||
      skillText.includes("frontend") ||
      skillText.includes("front end")
    ) {
      roles.push(
        "Frontend Developer",
        "React Developer",
        "Frontend Engineer"
      );
    }

    /*
      Python / Django / Flask skills.
    */
    if (
      skillText.includes("python") ||
      skillText.includes("django") ||
      skillText.includes("flask") ||
      skillText.includes("fastapi")
    ) {
      roles.push(
        "Python Developer",
        "Backend Developer",
        "Django Developer"
      );
    }

    /*
      Java / Spring skills.
    */
    if (
      skillText.includes("java") ||
      skillText.includes("spring") ||
      skillText.includes("spring boot")
    ) {
      roles.push(
        "Java Developer",
        "Spring Boot Developer",
        "Java Software Engineer"
      );
    }

    /*
      Backend / API skills.
    */
    if (
      skillText.includes("node") ||
      skillText.includes("express") ||
      skillText.includes("api") ||
      skillText.includes("backend") ||
      skillText.includes("rest")
    ) {
      roles.push(
        "Backend Developer",
        "API Developer"
      );
    }

    /*
      Database skills.
    */
    if (
      skillText.includes("mysql") ||
      skillText.includes("sql") ||
      skillText.includes("mongodb") ||
      skillText.includes("postgres")
    ) {
      roles.push(
        "Database Developer",
        "Backend Developer"
      );
    }

    /*
      Data-related skills.
    */
    if (
      skillText.includes("pandas") ||
      skillText.includes("numpy") ||
      skillText.includes("data") ||
      skillText.includes("machine learning")
    ) {
      roles.push(
        "Data Analyst",
        "Python Data Analyst",
        "Data Engineer"
      );
    }

    /*
      General software roles.
    */
    roles.push(
      "Software Engineer",
      "Full Stack Developer",
      "Web Developer"
    );

    return [...new Set(roles)];
  };

  const relatedRoles = getRelatedRoles();

  /*
    Create skill combinations
    for different recommended jobs.
  */
  const createJobSkills = (
    matchedStart,
    matchedCount,
    missingStart,
    missingCount
  ) => {
    const skills = [
      ...matchedSkills.slice(
        matchedStart,
        matchedStart + matchedCount
      ),
      ...missingSkills.slice(
        missingStart,
        missingStart + missingCount
      ),
    ];

    if (skills.length === 0) {
      return [
        targetRole,
        "Problem Solving",
        "Communication",
      ];
    }

    return [...new Set(skills)];
  };

  /*
    Job recommendation data.

    These are demonstration job listings.
    The application URLs can later be
    replaced with a real job API.
  */
  const jobs = [
    {
      company: "Google",
      logo: "G",
      logoClass: "google-logo",
      title: relatedRoles[0],
      location: "Bangalore, India",
      type: "Full Time",
      posted: "Posted 2 days ago",
      skills: createJobSkills(0, 4, 0, 2),
      salary: "₹12–18 LPA",
      applyUrl: "https://careers.google.com/jobs/",
    },

    {
      company: "Amazon",
      logo: "A",
      logoClass: "amazon-logo",
      title: relatedRoles[1] || "Software Engineer",
      location: "Hyderabad, India",
      type: "Full Time",
      posted: "Posted 4 days ago",
      skills: createJobSkills(1, 4, 1, 2),
      salary: "₹14–20 LPA",
      applyUrl: "https://www.amazon.jobs/",
    },

    {
      company: "Microsoft",
      logo: "M",
      logoClass: "microsoft-logo",
      title: relatedRoles[2] || "Software Engineer",
      location: "Hyderabad, India",
      type: "Full Time",
      posted: "Posted 1 week ago",
      skills: createJobSkills(2, 4, 2, 2),
      salary: "₹13–19 LPA",
      applyUrl: "https://jobs.careers.microsoft.com/",
    },

    {
      company: "Infosys",
      logo: "I",
      logoClass: "infosys-logo",
      title: relatedRoles[3] || "Software Engineer",
      location: "Pune, India",
      type: "Full Time",
      posted: "Posted 3 days ago",
      skills: createJobSkills(0, 5, 0, 1),
      salary: "₹6–9 LPA",
      applyUrl: "https://career.infosys.com/",
    },

    {
      company: "TCS",
      logo: "T",
      logoClass: "tcs-logo",
      title: relatedRoles[4] || "Software Engineer",
      location: "Chennai, India",
      type: "Full Time",
      posted: "Posted 5 days ago",
      skills: createJobSkills(0, 3, 0, 3),
      salary: "₹7–10 LPA",
      applyUrl: "https://www.tcs.com/careers",
    },
  ];

  /*
    Calculate match percentage.
  */

const calculateMatch = (job) => {
  const resumeSkills = [
    ...matchedSkills,
    ...missingSkills,
  ].map((skill) => skill.toLowerCase());

  const jobSkills = (job.skills || []).map((skill) =>
    skill.toLowerCase()
  );

  if (jobSkills.length === 0) {
    return 0;
  }

  const matchedCount = jobSkills.filter((skill) =>
    resumeSkills.includes(skill)
  ).length;

  const skillScore =
    (matchedCount / jobSkills.length) * 80;

  const roleText = targetRole.toLowerCase();
  const jobTitle = job.title.toLowerCase();

  const roleScore =
    roleText.includes(jobTitle) ||
    jobTitle.includes(roleText)
      ? 20
      : 0;

  return Math.min(
    100,
    Math.round(skillScore + roleScore)
  );
};

  /*
    Calculate and sort jobs by match score.
  */
  const jobsWithMatch = jobs
    .map((job) => ({
      ...job,
      match: calculateMatch(job),
    }))
    .sort((a, b) => b.match - a.match);

  /*
    Search jobs.
  */
const filteredJobs = jobsWithMatch.filter((job) => {
  const search = searchTerm.toLowerCase().trim();

  const matchesSearch =
    !search ||
    [
      job.company,
      job.title,
      job.location,
      job.type,
      ...job.skills,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search);

  const matchesLocation =
    locationFilter === "All" ||
    job.location === locationFilter;

  const matchesExperience =
    experienceFilter === "All" ||
    job.type === experienceFilter;

  return (
    matchesSearch &&
    matchesLocation &&
    matchesExperience
  );
});

  /*
    Open internal Job Details page.
  */
  const handleViewJob = (job) => {
    navigate("/job-details", {
      state: {
        job,
      },
    });
  };

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="dashboard-content jobs-page">

        {/* PAGE HEADER */}
        <header className="jobs-header">

          <div>
            <h2>Recommended Jobs ({filteredJobs.length})</h2>
            
<p className="jobs-data-note">
  Job listings are currently provided as sample opportunities for demonstrating
  AI-powered resume matching and job recommendations.
</p>

            <p>
              Jobs that match your skills, resume and career goals
            </p>
          </div>

        </header>
{/* SEARCH AND FILTERS */}
<section className="jobs-search-card">

  <div className="jobs-search-box">

    <Search size={18} />

    <input
      type="text"
      placeholder="Search jobs, companies or skills..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
    />

  </div>

  <div className="jobs-filter">

    <MapPin size={16} />

    <select
      value={locationFilter}
      onChange={(e) =>
        setLocationFilter(e.target.value)
      }
    >
      <option value="All">All Locations</option>
      <option value="Bangalore, India">
        Bangalore
      </option>
      <option value="Hyderabad, India">
        Hyderabad
      </option>
      <option value="Pune, India">
        Pune
      </option>
      <option value="Chennai, India">
        Chennai
      </option>
    </select>

  </div>

  <div className="jobs-filter">

    <BriefcaseBusiness size={16} />

    <select
      value={experienceFilter}
      onChange={(e) =>
        setExperienceFilter(e.target.value)
      }
    >
      <option value="All">All Experience</option>
      <option value="Full Time">
        Full Time
      </option>
    </select>

  </div>

</section>

        {/* RECOMMENDATION HEADER */}
        <div className="jobs-section-heading">

          <div>

            <h2>
              Recommended for {targetRole}
            </h2>

            <p>
              Based on your resume and AI-analyzed skills
            </p>

          </div>

          <span className="jobs-count">

            {filteredJobs.length}{" "}

            {filteredJobs.length === 1
              ? "Job"
              : "Jobs"}{" "}

            Found

          </span>

        </div>

        {/* USER MATCHED SKILLS */}
        {matchedSkills.length > 0 && (

          <div className="job-user-skills">

            <strong>
              Your matched skills:
            </strong>

            <div className="job-skills">

              {matchedSkills.map(
                (skill, index) => (

                  <span key={index}>
                    {skill}
                  </span>

                )
              )}

            </div>

          </div>

        )}

        {/* JOB LIST */}
        <section className="job-list">

          {!analysis ? (

            <div className="job-card job-empty-state">

              <div className="job-empty-icon">
                <BriefcaseBusiness size={32} />
              </div>

              <div className="job-title-area">

                <h3>
                  Analyze your resume first
                </h3>

                <p>
                  Upload and analyze your resume to get
                  personalized job recommendations based
                  on your skills and career goals.
                </p>

                <button
                  className="job-view-button"
                  onClick={() => navigate("/analyze")}
                >
                  Analyze Resume
                  <ArrowRight size={14} />
                </button>

              </div>

            </div>

          ) : filteredJobs.length > 0 ? (

            filteredJobs.map((job, index) => (

              <div
                className="job-card"
                key={`${job.company}-${index}`}
              >

                {/* JOB TOP */}
                <div className="job-card-top">

                  <div
                    className={`company-logo ${job.logoClass}`}
                  >
                    {job.logo}
                  </div>

                  <div className="job-title-area">

                    <h3>
                      {job.title}
                    </h3>

                    <p>
                      {job.company}
                    </p>

                  </div>

                  <div className="match-badge">
                    {job.match}% Match
                  </div>

                </div>

                {/* JOB DETAILS */}
                <div className="job-details">

                  <span>
                    <MapPin size={14} />
                    {job.location}
                  </span>

                  <span>
                    <BriefcaseBusiness size={14} />
                    {job.type}
                  </span>

                  <span>
                    <Clock3 size={14} />
                    {job.posted}
                  </span>

                </div>

                {/* REQUIRED SKILLS */}
                <div className="job-skills">

                  {job.skills.map(
                    (skill, skillIndex) => (

                      <span key={skillIndex}>
                        {skill}
                      </span>

                    )
                  )}

                </div>

                {/* BOTTOM */}
                <div className="job-card-bottom">

                  <div className="job-salary">
                    {job.salary}
                  </div>

                  <div className="job-card-actions">
  <button
    className="job-view-button"
    onClick={() => handleViewJob(job)}
  >
    View Job
    <ArrowRight size={14} />
  </button>

  <button
    className="job-apply-button"
    onClick={() => {
      if (job.applyUrl) {
        window.open(job.applyUrl, "_blank", "noopener,noreferrer");
      }
    }}
  >
    Apply
  </button>
</div>

                </div>

              </div>

            ))

          ) : (

            <div className="job-card job-empty-state">

              <div className="job-empty-icon">
                <Search size={32} />
              </div>

              <div className="job-title-area">

                <h3>
                  No jobs found
                </h3>

                <p>
                  Try searching for another job title,
                  company or skill.
                </p>

              </div>

            </div>

          )}

        </section>

        {/* ROADMAP TIP */}
        <section className="job-tip">

          <div className="job-tip-icon">
            <Star size={18} />
          </div>

          <div>

            <h3>
              Improve your match score
            </h3>

            <p>
              Learn the missing skills from your
              Skill Gap Roadmap to increase your
              chances of matching more jobs.
            </p>

          </div>

          <button
            onClick={() =>
              navigate("/roadmap")
            }
          >
            View Roadmap
            <ArrowRight size={14} />
          </button>

        </section>

      </main>

    </div>
  );
}

export default JobRecommendations;