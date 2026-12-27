
import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard({ onLogout }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/user/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(response.data.user);
      } catch (err) {
        setError("Unable to load profile. Please login again.");
      }
    };

    fetchProfile();
  }, []);

  if (error) {
    return (
      <div className="app-container">
        <div className="dashboard-card">
          <p className="error-message">{error}</p>
          <button onClick={onLogout}>Back to Login</button>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="app-container">
        <div className="dashboard-card">
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <div className="avatar">
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <h2>Welcome, {user.name}!</h2>
          <p className="dashboard-subtitle">
            Your personal dashboard
          </p>
        </div>

        <div className="profile-section">
          <h3>Profile Information</h3>

          <div className="profile-item">
            <span>Full Name</span>
            <strong>{user.name}</strong>
          </div>

          <div className="profile-item">
            <span>Email Address</span>
            <strong>{user.email}</strong>
          </div>

          <div className="profile-item">
            <span>Account Status</span>
            <strong className="status-active">Active</strong>
          </div>
        </div>

        <button onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;



