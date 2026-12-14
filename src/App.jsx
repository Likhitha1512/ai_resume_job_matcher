import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AnalyzeResume from "./pages/AnalyzeResume";
import AnalysisResults from "./pages/AnalysisResults";
import ATSChecker from "./pages/ATSChecker";
import JobRecommendations from "./pages/JobRecommendations";
import SkillGapRoadmap from "./pages/SkillGapRoadmap";
import Profile from "./pages/Profile";
import History from "./pages/History";
import JobDetails from "./pages/JobDetails";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analyze" element={<AnalyzeResume />} />
        <Route
          path="/analysis-results"
          element={<AnalysisResults />}
        />
        <Route path="/ats" element={<ATSChecker />} />
        <Route path="/jobs" element={<JobRecommendations />} />
        <Route
  path="/job-details"
  element={<JobDetails />}
/>
        <Route
  path="/roadmap"
  element={<SkillGapRoadmap />}
/>
<Route path="/profile" element={<Profile />} />
<Route path="/history" element={<History />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;