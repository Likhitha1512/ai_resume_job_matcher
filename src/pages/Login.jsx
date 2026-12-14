import {
  BriefcaseBusiness,
  Mail,
  Lock,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-page">

      {/* Left decorative area */}
      <div className="login-visual">

        <div className="login-brand">
          <div className="brand-icon">
            <BriefcaseBusiness size={19} />
          </div>

          <span>ResumeMatcher</span>
        </div>

        <div className="rocket-wrapper">

          <div className="rocket">
            <div className="rocket-window"></div>
            <div className="rocket-body"></div>
            <div className="rocket-fin left-fin"></div>
            <div className="rocket-fin right-fin"></div>
            <div className="rocket-fire"></div>
          </div>

          <div className="cloud cloud-one"></div>
          <div className="cloud cloud-two"></div>
          <div className="cloud cloud-three"></div>

        </div>

        <div className="login-star star-a">✦</div>
        <div className="login-star star-b">✦</div>

      </div>

      {/* Login card */}
      <div className="login-content">

        <div className="login-card">

          <div className="login-card-logo">
            <div className="brand-icon">
              <BriefcaseBusiness size={19} />
            </div>

            <h2>ResumeMatcher</h2>
          </div>

          <h1>Login</h1>

          <p className="login-subtitle">
            Welcome back!
          </p>

          <form>

            <div className="login-input">
              <Mail size={16} />

              <input
                type="email"
                placeholder="Email Address"
              />
            </div>

            <div className="login-input">
              <Lock size={16} />

              <input
                type="password"
                placeholder="Password"
              />
            </div>

            <div className="login-options">

              <label>
                <input type="checkbox" />
                <span>Remember Me</span>
              </label>

              <a href="#">Forgot Password?</a>

            </div>

            <button
  type="button"
  className="login-submit"
  onClick={() => navigate("/dashboard")}
>
  Login
  <ArrowRight size={15} />
</button>

          </form>

          <p className="login-switch">
            Don't have an account?
            <button onClick={() => navigate("/signup")}>
              Sign Up
            </button>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;