import { useState, useEffect } from "react";
import { complaintApi } from "../api/endpoints";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";

const CATEGORIES = ["ELECTRICAL", "PLUMBING", "WIFI_NETWORK", "MESS_FOOD", "SECURITY", "CLEANLINESS", "FURNITURE", "OTHER"];

export default function StudentDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ description: "", category: "ELECTRICAL", roomNumber: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadComplaints = () => {
    complaintApi.getMine().then((res) => setComplaints(res.data.content)).catch(() => {});
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await complaintApi.create(form);
      setForm({ description: "", category: "ELECTRICAL", roomNumber: "" });
      setShowForm(false);
      loadComplaints();
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit complaint.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="page-container">
        <div className="page-header">
          <h1>My Complaints</h1>
          <button className="primary-btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "+ Raise Complaint"}
          </button>
        </div>

        {showForm && (
          <form className="complaint-form" onSubmit={handleSubmit}>
            {error && <div className="error-banner">{error}</div>}
            <label>Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c.replace("_", " ")}</option>)}
            </select>

            <label>Room Number</label>
            <input value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} placeholder="e.g. B-204" />

            <label>Description</label>
            <textarea
              required
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the issue in detail..."
            />

            <button type="submit" className="primary-btn" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Complaint"}
            </button>
          </form>
        )}

        <div className="complaint-list">
          {complaints.length === 0 && <p className="empty-state">No complaints yet.</p>}
          {complaints.map((c) => (
            <div className="complaint-card" key={c.id}>
              <div className="complaint-card-header">
                <span className="category-tag">{c.category.replace("_", " ")}</span>
                <StatusBadge status={c.status} />
              </div>
              <p className="complaint-desc">{c.description}</p>
              {c.roomNumber && <p className="complaint-meta">Room: {c.roomNumber}</p>}
              {c.wardenRemarks && <p className="complaint-remarks">Warden remarks: {c.wardenRemarks}</p>}
              <p className="complaint-date">Raised {new Date(c.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
