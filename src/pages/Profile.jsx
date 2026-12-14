import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
  Save,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import "../App.css";

function Profile() {
  const [profile, setProfile] = useState({
    fullName: "Pericherla Likhitha",
    email: "pericherlalikhitha@gmail.com",
    phone: "+91 1234567890",
    location: "Visakhapatnam, India",
    currentRole: "Frontend Developer",
    targetRole: "Full Stack Developer",
  });

  const [saved, setSaved] = useState(false);

  /*
    Load saved profile information when
    the page opens.
  */
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");

    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (error) {
        console.error("Failed to load profile:", error);
      }
    }
  }, []);

  /*
    Get the latest target role from
    the job description used for analysis.
  */
  const getTargetRole = () => {
    const jobDescription =
      localStorage.getItem("jobDescription") || "";

    if (!jobDescription.trim()) {
      return "Full Stack Developer";
    }

    const firstLine = jobDescription
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line.length > 0);

    return firstLine || "Full Stack Developer";
  };

  /*
    Update profile field.
  */
  const handleChange = (field, value) => {
    setProfile((previousProfile) => ({
      ...previousProfile,
      [field]: value,
    }));

    setSaved(false);
  };

  /*
    Save profile information.
  */
  const handleSave = () => {
    localStorage.setItem(
      "userProfile",
      JSON.stringify(profile)
    );

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  /*
    Use the latest target role if the user
    has not manually saved one.
  */
  const targetRole =
    profile.targetRole || getTargetRole();

  /*
    Use the first letter of the user's name
    for the profile avatar.
  */
  const avatarLetter =
    profile.fullName?.trim()?.charAt(0)?.toUpperCase() || "L";

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="dashboard-content profile-page">

        {/* Header */}
        <div className="profile-page-header">

          <div>

            <h1>Profile Settings</h1>

            <p>
              Manage your personal information and career preferences
            </p>

          </div>

        </div>

        {/* Profile top card */}
        <section className="profile-main-card">

          <div className="profile-avatar-large">
            {avatarLetter}
          </div>

          <div className="profile-user-info">

            <h2>
              {profile.fullName}
            </h2>

            <p>
              {targetRole}
            </p>

            <span>
              {saved
                ? "Profile saved successfully"
                : "Manage your profile information"}
            </span>

          </div>

          <button
            className="change-photo-button"
            type="button"
            onClick={() => {
              alert(
                "Profile photo upload will be added in a later version."
              );
            }}
          >
            Change Photo
          </button>

        </section>

        {/* Personal Information */}
        <section className="profile-section-card">

          <div className="profile-section-heading">

            <UserRound size={19} />

            <div>

              <h2>Personal Information</h2>

              <p>
                Update your basic profile information
              </p>

            </div>

          </div>

          <div className="profile-form-grid">

            {/* Full Name */}
            <div className="profile-field">

              <label>Full Name</label>

              <div className="profile-input">

                <UserRound size={16} />

                <input
                  type="text"
                  value={profile.fullName}
                  onChange={(e) =>
                    handleChange(
                      "fullName",
                      e.target.value
                    )
                  }
                />

              </div>

            </div>

            {/* Email */}
            <div className="profile-field">

              <label>Email Address</label>

              <div className="profile-input">

                <Mail size={16} />

                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    handleChange(
                      "email",
                      e.target.value
                    )
                  }
                />

              </div>

            </div>

            {/* Phone */}
            <div className="profile-field">

              <label>Phone Number</label>

              <div className="profile-input">

                <Phone size={16} />

                <input
                  type="text"
                  value={profile.phone}
                  onChange={(e) =>
                    handleChange(
                      "phone",
                      e.target.value
                    )
                  }
                />

              </div>

            </div>

            {/* Location */}
            <div className="profile-field">

              <label>Location</label>

              <div className="profile-input">

                <MapPin size={16} />

                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) =>
                    handleChange(
                      "location",
                      e.target.value
                    )
                  }
                />

              </div>

            </div>

          </div>

        </section>

        {/* Career Information */}
        <section className="profile-section-card">

          <div className="profile-section-heading">

            <BriefcaseBusiness size={19} />

            <div>

              <h2>Career Information</h2>

              <p>
                Tell us about your career goals
              </p>

            </div>

          </div>

          <div className="profile-form-grid">

            {/* Current Role */}
            <div className="profile-field">

              <label>Current Role</label>

              <div className="profile-input">

                <BriefcaseBusiness size={16} />

                <input
                  type="text"
                  value={profile.currentRole}
                  onChange={(e) =>
                    handleChange(
                      "currentRole",
                      e.target.value
                    )
                  }
                />

              </div>

            </div>

            {/* Target Role */}
            <div className="profile-field">

              <label>Target Role</label>

              <div className="profile-input">

                <GraduationCap size={16} />

                <input
                  type="text"
                  value={profile.targetRole || getTargetRole()}
                  onChange={(e) =>
                    handleChange(
                      "targetRole",
                      e.target.value
                    )
                  }
                />
              


              </div>

            </div>

          </div>

          {/* Save Button */}
          <button
            className="profile-save-button"
            type="button"
            onClick={handleSave}
          >

            <Save size={16} />

            {saved
              ? "Changes Saved"
              : "Save Changes"}

          </button>

        </section>

      </main>

    </div>
  );
}

export default Profile;