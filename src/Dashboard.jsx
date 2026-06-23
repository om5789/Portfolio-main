import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/admin/analytics",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setData(res.data.analytics);
      } catch (error) {
        console.log(error);
      }
    };

    fetchAnalytics();
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">

        <h1>🚀 Admin Dashboard</h1>

        <div className="stats-grid">

          <div className="stat-card visitors">
            <span>👁️</span>
            <h2>{data.totalVisitors || 0}</h2>
            <p>Total Visitors</p>
          </div>

          <div className="stat-card downloads">
            <span>📥</span>
            <h2>{data.totalDownloads || 0}</h2>
            <p>Total Downloads</p>
          </div>

          <div className="stat-card messages">
            <span>💬</span>
            <h2>{data.totalMessages || 0}</h2>
            <p>Total Messages</p>
          </div>

          <div className="stat-card projects">
            <span>🚀</span>
            <h2>{data.totalProjects || 0}</h2>
            <p>Total Projects</p>
          </div>

          <div className="stat-card blogs">
            <span>📝</span>
            <h2>{data.totalBlogs || 0}</h2>
            <p>Total Blogs</p>
          </div>

        </div>

        <div className="btn-group">
          <button onClick={() => (window.location.href = "/home")}>
            👤 View Portfolio
          </button>

          <button onClick={() => (window.location.href = "/messages")}>
            💬 View Messages
          </button>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;