
import { useEffect, useState } from "react";
import {
  FileText,
  CalendarDays,
  ArrowRight,
  Search,
  Target,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../App.css";

function History() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  /*
    Get saved profile information.
  */
  let savedProfile = null;

  try {
    const profileData =
      localStorage.getItem("userProfile");

    if (profileData) {
      savedProfile = JSON.parse(profileData);
    }
  } catch (error) {
    console.error(
      "Failed to parse saved profile:",
      error
    );
  }

  /*
    Get target role from Profile.
  */
  const profileTargetRole =
    savedProfile?.targetRole?.trim() || "";

  useEffect(() => {
    fetch(
      "http://127.0.0.1:8000/api/resumes/history/"
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            "Failed to fetch history"
          );
        }

        return response.json();
      })
      .then((data) => {
        setHistory(data);
      })
      .catch((error) => {
        console.error(
          "History error:",
          error
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  /*
    Get role name.

    Profile target role has priority.
    Otherwise use the job description.
  */
  const getRoleName = (jobDescription) => {
    if (profileTargetRole) {
      return profileTargetRole;
    }

    if (!jobDescription) {
      return "Resume Analysis";
    }

    const firstLine =
      jobDescription
        .split("\n")
        .map((line) => line.trim())
        .find(
          (line) => line.length > 0
        );

    return (
      firstLine || "Resume Analysis"
    );
  };

  /*
    Parse analysis result and get
    Match Score.
  */
  const getMatchScore = (analysisResult) => {
    if (!analysisResult) {
      return null;
    }

    try {
      const cleaned =
        analysisResult
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

      const parsed =
        JSON.parse(cleaned);

      return (
        parsed?.match_score ?? null
      );
    } catch (error) {
      console.error(
        "Match score parsing error:",
        error
      );

      return null;
    }
  };

  /*
    Parse ATS result and get
    ATS Score.
  */
  const getAtsScore = (atsResult) => {
    if (!atsResult) {
      return null;
    }

    try {
      const cleaned =
        atsResult
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

      const parsed =
        JSON.parse(cleaned);

      return (
        parsed?.ats_score ?? null
      );
    } catch (error) {
      console.error(
        "ATS parsing error:",
        error
      );

      return null;
    }
  };

  /*
    Search history.
  */
  const filteredHistory =
    history.filter((item) => {
      const search =
        searchTerm
          .toLowerCase()
          .trim();

      if (!search) {
        return true;
      }

      const role =
        getRoleName(
          item.job_description
        );

      return (
        item.file_name
          .toLowerCase()
          .includes(search) ||
        role
          .toLowerCase()
          .includes(search)
      );
    });

  /*
    Open selected analysis.
  */
  const openAnalysis = (item) => {
    if (!item.analysis_result) {
      alert(
        "This resume was uploaded before analysis history was enabled."
      );

      return;
    }

    localStorage.setItem(
      "resumeAnalysis",
      JSON.stringify({
        resume_id: item.resume_id,
        analysis:
          item.analysis_result,
      })
    );

    localStorage.setItem(
      "atsAnalysis",
      JSON.stringify({
        resume_id: item.resume_id,
        ats_analysis:
          item.ats_result,
      })
    );

    localStorage.setItem(
      "jobDescription",
      item.job_description || ""
    );

    navigate(
      "/analysis-results"
    );
  };

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="dashboard-content history-page">

        {/* HEADER */}

        <div className="history-header">

          <div>

            <h1>
              Analysis History
            </h1>

            <p>
              View your previous resume
              analyses and ATS results
            </p>

          </div>

        </div>

        {/* SEARCH */}

        <div className="history-search-card">

          <div className="history-search-box">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search by job role or resume..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(
                  e.target.value
                )
              }
            />

          </div>

        </div>

        {/* LOADING */}

        {loading ? (

          <div className="history-empty-card">

            <p>
              Loading your analysis history...
            </p>

          </div>

        ) : filteredHistory.length === 0 ? (

          /* EMPTY */

          <div className="history-empty-card">

            <FileText size={36} />

            <h3>
              No analysis history found
            </h3>

            <p>
              Analyze a resume to see
              your results here.
            </p>

          </div>

        ) : (

          /* HISTORY LIST */

          <section className="history-list">

            {filteredHistory.map(
              (item) => {

                const matchScore =
                  getMatchScore(
                    item.analysis_result
                  );

                const atsScore =
                  getAtsScore(
                    item.ats_result
                  );

                const role =
                  getRoleName(
                    item.job_description
                  );

                return (

                  <div
                    className="history-card"
                    key={item.resume_id}
                  >

                    {/* LEFT */}

                    <div className="history-card-left">

                      <div className="history-file-icon">
                        <FileText
                          size={22}
                        />
                      </div>

                      <div>

                        <h3>
                          {role}
                        </h3>

                        <p>
                          {item.file_name.replace(
                            "resumes/",
                            ""
                          )}
                        </p>

                        <span className="history-date">

                          <CalendarDays
                            size={14}
                          />

                          {new Date(
                            item.uploaded_at
                          ).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )}

                        </span>

                      </div>

                    </div>

                    {/* RIGHT */}

                    <div className="history-card-right">

                      <div className="history-scores">

                        {/* MATCH SCORE */}

                        <div className="history-score">

                          <Target
                            size={16}
                          />

                          {matchScore !== null ? (

                            <>

                              <strong>
                                {matchScore}%
                              </strong>

                              <span>
                                Match
                              </span>

                            </>

                          ) : (

                            <span>
                              No Match
                            </span>

                          )}

                        </div>

                        {/* ATS SCORE */}

                        <div className="history-score">

                          {atsScore !== null ? (

                            <>

                              <strong>
                                {atsScore}%
                              </strong>

                              <span>
                                ATS
                              </span>

                            </>

                          ) : (

                            <span>
                              No ATS
                            </span>

                          )}

                        </div>

                      </div>
                     
<div className="history-analysis-status">
  {item.analysis_result ? (
    <span className="history-status-complete">
      Analysis completed
    </span>
  ) : (
    <span className="history-status-pending">
      Analysis pending
    </span>
  )}
</div>

                      <button
                        className="history-view-button"
                        onClick={() =>
                          openAnalysis(
                            item
                          )
                        }
                      >

                        View Results

                        <ArrowRight
                          size={15}
                        />

                      </button>

                    </div>

                  </div>

                );
              }
            )}

          </section>

        )}

      </main>

    </div>
  );
}

export default History;