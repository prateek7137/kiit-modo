import { useState, useEffect } from "react";
import { adminApi } from "../api/endpoints";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#6366f1", "#f59e0b", "#10b981", "#ef4444"];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    adminApi.getStats().then((res) => setStats(res.data)).catch(() => {});
    adminApi.getAllComplaints().then((res) => setComplaints(res.data.content)).catch(() => {});
  }, []);

  if (!stats) return <div><Navbar /><div className="page-container">Loading...</div></div>;

  const statusData = [
    { name: "Open", value: stats.openCount },
    { name: "In Progress", value: stats.inProgressCount },
    { name: "Resolved", value: stats.resolvedCount },
    { name: "Escalated", value: stats.escalatedCount },
  ];

  const categoryData = Object.entries(stats.countByCategory || {})
    .map(([name, value]) => ({ name: name.replace("_", " "), value }))
    .filter((d) => d.value > 0);

  return (
    <div>
      <Navbar />
      <div className="page-container">
        <h1>Admin Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card"><span className="stat-number">{stats.totalComplaints}</span><span className="stat-label">Total Complaints</span></div>
          <div className="stat-card"><span className="stat-number">{stats.openCount}</span><span className="stat-label">Open</span></div>
          <div className="stat-card"><span className="stat-number">{stats.escalatedCount}</span><span className="stat-label">Escalated</span></div>
          <div className="stat-card"><span className="stat-number">{stats.averageResolutionHours}h</span><span className="stat-label">Avg. Resolution Time</span></div>
        </div>

        <div className="charts-row">
          <div className="chart-box">
            <h3>Status Breakdown</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={90} label>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-box">
            <h3>Complaints by Category</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={categoryData}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <h2>All Complaints</h2>
        <div className="complaint-list">
          {complaints.map((c) => (
            <div className="complaint-card" key={c.id}>
              <div className="complaint-card-header">
                <span className="category-tag">{c.category.replace("_", " ")}</span>
                <StatusBadge status={c.status} />
              </div>
              <p className="complaint-desc">{c.description}</p>
              <p className="complaint-meta">{c.studentName} · {c.hostelName}</p>
              <p className="complaint-date">Raised {new Date(c.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
