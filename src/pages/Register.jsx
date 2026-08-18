import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authApi, hostelApi } from "../api/endpoints";
import { useAuth } from "../context/AuthContext";
import WakeBanner from "../components/WakeBanner";
import kiitLogo from "../assets/KIIT-logo-HD.png";

const WAKE_THRESHOLD_MS = 2500;

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    role: "STUDENT",
    hostelName: "",
  });
  const [hostels, setHostels] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [waking, setWaking] = useState(false);
  const wakeTimer = useRef(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    hostelApi.getAll().then((res) => setHostels(res.data)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setWaking(false);
    wakeTimer.current = setTimeout(() => setWaking(true), WAKE_THRESHOLD_MS);
    try {
      const res = await authApi.register(form);
      login(res.data);
      const role = res.data.role;
      if (role === "ADMIN") navigate("/admin");
      else if (role === "WARDEN") navigate("/warden");
      else navigate("/student");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      clearTimeout(wakeTimer.current);
      setWaking(false);
      setLoading(false);
    }
  };

  const needsHostel = form.role === "STUDENT" || form.role === "WARDEN";

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo-wrap">
          <img src={kiitLogo} alt="KIIT logo" />
        </div>
        <h1>Create Account</h1>
        <p className="subtitle">Join the KIIT grievance system</p>
        {error && <div className="error-banner">{error}</div>}
        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />

          <label>Email</label>
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />

          <label>Password</label>
          <input type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />

          <label>Role</label>
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="STUDENT">Student</option>
            <option value="WARDEN">Warden</option>
            <option value="ADMIN">Admin</option>
          </select>

          {form.role === "STUDENT" && (
            <>
              <label>Roll Number</label>
              <input value={form.rollNumber} onChange={(e) => setForm({ ...form, rollNumber: e.target.value })} />
            </>
          )}

          {needsHostel && (
            <>
              <label>Hostel</label>
              <select required value={form.hostelName} onChange={(e) => setForm({ ...form, hostelName: e.target.value })}>
                <option value="">Select hostel</option>
                {hostels.map((h) => (
                  <option key={h.id} value={h.name}>{h.name}</option>
                ))}
              </select>
            </>
          )}

          <button type="submit" disabled={loading}>
            {loading && <span className="btn-spinner" />}
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>
        <WakeBanner show={waking} />
        <p className="switch-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
