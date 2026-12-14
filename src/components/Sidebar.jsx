import {
  BriefcaseBusiness,
  Home,
  FileSearch,
  Briefcase,
  ShieldCheck,
  UserRound,
  LogOut,
  Crown,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import "../App.css";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      icon: Home,
      path: "/dashboard",
    },
    {
      name: "Analyze Resume",
      icon: FileSearch,
      path: "/analyze",
    },
    {
      name: "Job Recommendations",
      icon: Briefcase,
      path: "/jobs",
    },
    {
      name: "ATS Checker",
      icon: ShieldCheck,
      path: "/ats",
    },
    {
      name: "Profile",
      icon: UserRound,
      path: "/profile",
    },
  ];

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-brand">

        <div className="sidebar-logo">
          <BriefcaseBusiness size={17} />
        </div>

        <span>ResumeMatcher</span>

      </div>

      {/* Navigation */}
      <nav className="sidebar-menu">

        {menuItems.map((item) => {
          const Icon = item.icon;

          const active = location.pathname === item.path;

          return (
            <button
              key={item.name}
              className={`sidebar-item ${active ? "active" : ""}`}
              onClick={() => navigate(item.path)}
            >
              <Icon size={15} />
              <span>{item.name}</span>
            </button>
          );
        })}

      </nav>

      {/* Bottom */}
      <div className="sidebar-bottom">

        <div className="upgrade-card">

          <div className="upgrade-icon">
            <Crown size={17} />
          </div>

          <h4>Upgrade to Pro</h4>

          <p>Unlock more features!</p>

          <button>
            Upgrade
          </button>

        </div>

        <button
          className="sidebar-logout"
          onClick={() => navigate("/")}
        >
          <LogOut size={15} />
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;