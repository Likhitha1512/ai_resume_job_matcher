import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Mail,
  Lock,
  UserRound,
  ArrowRight,
} from "lucide-react";
import "../App.css";

function Signup() {
    const navigate = useNavigate();
  return (
    <div className="auth-page">

      {/* Left illustration section */}
      <div className="auth-visual">

        <div className="auth-brand">
          <div className="brand-icon">
            <BriefcaseBusiness size={19} />
          </div>
          <span>ResumeMatcher</span>
        </div>

        <div className="career-bubble">
          Build a
          <br />
          better career!
        </div>

        <div className="auth-illustration">
          <div className="person-head"></div>
          <div className="person-body"></div>

          <div className="laptop">
            <div className="laptop-screen"></div>
            <div className="laptop-base"></div>
          </div>
        </div>

        <div className="auth-shape shape-one"></div>
        <div className="auth-shape shape-two"></div>

      </div>

      {/* Signup card */}
      <div className="auth-content">

        <div className="signup-card">

          <div className="auth-card-logo">
            <div className="brand-icon">
              <BriefcaseBusiness size={19} />
            </div>
            <h2>ResumeMatcher</h2>
          </div>

          <h1>Create Account</h1>

          <p className="auth-subtitle">
            Start your journey towards your dream job
          </p>

          <form>

            <div className="input-group">
              <UserRound size={16} />
              <input
                type="text"
                placeholder="Full Name"
              />
            </div>

            <div className="input-group">
              <Mail size={16} />
              <input
                type="email"
                placeholder="Email Address"
              />
            </div>

            <div className="input-group">
              <Lock size={16} />
              <input
                type="password"
                placeholder="Password"
              />
            </div>

            <div className="input-group">
              <UserRound size={16} />
              <input
                type="password"
                placeholder="Confirm Password"
              />
            </div>

            <button className="signup-button" onClick={() => navigate("/signup")}>
  Sign Up
</button>

          </form>

          <p className="auth-switch">
  Already have an account?
  <button
    type="button"
    onClick={() => navigate("/login")}
  >
    Login
  </button>
</p>

        </div>

      </div>

    </div>
  );
}

export default Signup;