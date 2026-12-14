
import {
  ArrowLeft,
  MapPin,
  BriefcaseBusiness,
  Clock3,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../App.css";

function JobDetails() {
  const navigate = useNavigate();
  const location = useLocation();

  /*
    Get the selected job from navigation state.
  */
  const job = location.state?.job;

  /*
    If no job was selected, return to jobs page.
  */
  if (!job) {
    return (
      <div className="app-layout">

        <Sidebar />

        <main className="dashboard-content">

          <div className="job-empty-state">

            <h2>
              Job Not Found
            </h2>

            <p>
              Please select a job from the Job Recommendations page.
            </p>

            <button
              className="job-view-button"
              onClick={() => navigate("/jobs")}
            >
              Back to Jobs
              <ArrowRight size={14} />
            </button>

          </div>

        </main>

      </div>
    );
  }

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="dashboard-content job-details-page">

        {/* BACK BUTTON */}

        <button
          className="job-back-button"
          onClick={() => navigate("/jobs")}
        >
          <ArrowLeft size={16} />
          Back to Job Recommendations
        </button>

        {/* JOB HEADER */}

        <section className="job-details-header">

          <div
            className={`company-logo ${job.logoClass}`}
          >
            {job.logo}
          </div>

          <div className="job-details-title">

            <h1>
              {job.title}
            </h1>

            <p>
              {job.company}
            </p>

          </div>

          <div className="match-badge">
            {job.match}% Match
          </div>

        </section>

        {/* JOB INFORMATION */}

        <section className="job-info-grid">

          <div className="job-info-item">

            <MapPin size={18} />

            <div>
              <span>Location</span>
              <strong>{job.location}</strong>
            </div>

          </div>

          <div className="job-info-item">

            <BriefcaseBusiness size={18} />

            <div>
              <span>Job Type</span>
              <strong>{job.type}</strong>
            </div>

          </div>

          <div className="job-info-item">

            <Clock3 size={18} />

            <div>
              <span>Posted</span>
              <strong>{job.posted}</strong>
            </div>

          </div>

          <div className="job-info-item">

            <CheckCircle2 size={18} />

            <div>
              <span>Salary</span>
              <strong>{job.salary}</strong>
            </div>

          </div>

        </section>

        {/* REQUIRED SKILLS */}

        <section className="job-details-card">

          <h2>
            Required Skills
          </h2>

          <p>
            Skills relevant to this job based on
            your resume analysis.
          </p>

          <div className="job-skills">

            {job.skills?.map(
              (skill, index) => (

                <span key={index}>
                  {skill}
                </span>

              )
            )}

          </div>

        </section>

        {/* WHY THIS JOB */}

<section className="job-details-card">
  <h2>Why This Job Matches You</h2>

  <p>
    Our AI compared your resume skills with the requirements of this
    recommended role.
  </p>

  <div className="job-match-message">
    <CheckCircle2 size={18} />
    <span>
      Your resume has a {job.match}% match with this job.
    </span>
  </div>

  <div className="job-match-breakdown">
    <div>
      <span>Target Role</span>
      <strong>{job.title}</strong>
    </div>

    <div>
      <span>Skills Considered</span>
      <strong>{job.skills?.length || 0}</strong>
    </div>

    <div>
      <span>Match Score</span>
      <strong>{job.match}%</strong>
    </div>
  </div>
</section>

        {/* APPLY SECTION */}

        <section className="job-apply-card">

          <div>

            <h2>
              Interested in this job?
            </h2>

            <p>
              Visit the company's job portal to find
              the actual opening and application details.
            </p>

          </div>

          <button
            className="job-view-button"
            onClick={() => {
              const query = encodeURIComponent(
                `${job.title} ${job.company} India`
              );

              window.open(
                `https://www.google.com/search?q=${query}`,
                "_blank"
              );
            }}
          >
            Find Job & Apply
            <ArrowRight size={14} />
          </button>

        </section>

      </main>

    </div>
  );
}

export default JobDetails;