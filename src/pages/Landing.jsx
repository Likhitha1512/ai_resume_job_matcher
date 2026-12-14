import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle,
  FileText,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import "../App.css";

function Landing() {
    const navigate = useNavigate();
  return (
    <div className="landing-page">

      {/* Navbar */}
      <nav className="navbar">

        <div className="brand">
          <div className="brand-icon">
            <BriefcaseBusiness size={19} />
          </div>

          <span>ResumeMatcher</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

       <button
  className="login-button"
  onClick={() => navigate("/login")}
>
  Login
</button>

      </nav>

      {/* Hero */}
      <main id="home">

        <section className="hero-section">

          {/* Left side */}
          <div className="hero-content">

            <h1>
              <span>AI Resume &</span>
              <br />
              <strong>Job Matcher</strong>
            </h1>

            <p className="hero-description">
              Upload your resume and job description,
              <br />
              get instant match score, find skill gaps,
              <br />
              and receive personalized suggestions!
            </p>

            <div className="hero-buttons">

              <button
  className="get-started"
  onClick={() => navigate("/signup")}
>
  Get Started
  <ArrowRight size={17} />
</button>

              <button className="learn-more">
                Learn More
              </button>

            </div>

          </div>

          {/* Right illustration */}
          <div className="hero-visual">

            <div className="purple-glow"></div>

            {/* Resume */}
            <div className="resume-card visual-card">

              <div className="card-title">
                <FileText size={17} />
                <span>RESUME</span>
              </div>

              <div className="profile-row">
                <div className="profile-circle">
                  <UserRound size={24} />
                </div>

                <div className="resume-lines">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>

              <div className="document-lines">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

            </div>

            {/* Job description */}
            <div className="job-card visual-card">

              <div className="card-title">
                <span>JOB</span>
                <span>DESCRIPTION</span>
              </div>

              <div className="job-lines">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="job-box"></div>

            </div>

            {/* AI circle */}
            <div className="ai-circle">
              <Sparkles size={23} />
              <span>AI</span>
            </div>

            {/* Connecting curve */}
            <div className="connection-ring"></div>

            {/* Match score */}
            <div className="match-score-card">

              <div>
                <p>Match Score</p>
                <h2>92%</h2>
              </div>

              <div className="success-icon">
                <CheckCircle size={28} />
              </div>

            </div>

            {/* Decorative stars */}
            <div className="star star-one">✦</div>
            <div className="star star-two">✦</div>
            <div className="star star-three">✦</div>

          </div>

        </section>

        {/* Feature strip */}
        <section className="feature-strip" id="features">

          <div className="feature-item">
            <div className="feature-symbol lightning">ϟ</div>
            <span>Instant Analysis</span>
          </div>

          <div className="feature-item">
            <div className="feature-symbol shield">
              <ShieldCheck size={18} />
            </div>
            <span>ATS Checker</span>
          </div>

          <div className="feature-item">
            <div className="feature-symbol bulb">
              <Lightbulb size={18} />
            </div>
            <span>Personalized Tips</span>
          </div>

          <div className="feature-item">
            <div className="feature-symbol growth">
              <BriefcaseBusiness size={17} />
            </div>
            <span>Career Growth</span>
          </div>

        </section>

      </main>

    </div>
  );
}

export default Landing;