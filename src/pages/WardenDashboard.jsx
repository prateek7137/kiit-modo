import { useState, useEffect } from "react";
import { complaintApi } from "../api/endpoints";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";

const STATUS_FILTERS = ["", "OPEN", "IN_PROGRESS", "RESOLVED", "ESCALATED"];

export default function WardenDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("");
  const [remarksDraft, setRemarksDraft] = useState({});

  const loadComplaints = (status) => {
    complaintApi.getForWarden(status).then((res) => setComplaints(res.data.content)).catch(() => {});
  };

  useEffect(() => {
    loadComplaints(filter);
  }, [filter]);

  const handleStatusChange = async (id, status) => {
    try {
      await complaintApi.updateStatus(id, { status, wardenRemarks: remarksDraft[id] || undefined });
      loadComplaints(filter);
    } catch (err) {
      alert(err.response?.data?.message || "Could not update status.");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="page-container">
        <div className="page-header">
          <h1>Hostel Complaints</h1>
        </div>

        <div className="filter-row">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s || "ALL"}
              className={`filter-chip ${filter === s ? "active" : ""}`}
              onClick={() => setFilter(s)}
            >
              {s || "All"}
            </button>
          ))}
        </div>

        <div className="complaint-list">
          {complaints.length === 0 && <p className="empty-state">No complaints found.</p>}
          {complaints.map((c) => (
            <div className="complaint-card" key={c.id}>
              <div className="complaint-card-header">
                <span className="category-tag">{c.category.replace("_", " ")}</span>
                <StatusBadge status={c.status} />
              </div>
              <p className="complaint-desc">{c.description}</p>
              <p className="complaint-meta">
                {c.studentName} {c.roomNumber && `· Room ${c.roomNumber}`}
              </p>
              <p className="complaint-date">Raised {new Date(c.createdAt).toLocaleDateString()}</p>

              <textarea
                className="remarks-input"
                placeholder="Add remarks (optional)"
                value={remarksDraft[c.id] ?? c.wardenRemarks ?? ""}
                onChange={(e) => setRemarksDraft({ ...remarksDraft, [c.id]: e.target.value })}
              />

              <div className="action-row">
                <button onClick={() => handleStatusChange(c.id, "IN_PROGRESS")} className="secondary-btn">Mark In Progress</button>
                <button onClick={() => handleStatusChange(c.id, "RESOLVED")} className="primary-btn">Mark Resolved</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
