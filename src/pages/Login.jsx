import { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authApi } from "../api/endpoints";
import { useAuth } from "../context/AuthContext";
import WakeBanner from "../components/WakeBanner";
import kiitLogo from "../assets/KIIT-logo-HD.png";

const WAKE_THRESHOLD_MS = 2500;

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [waking, setWaking] = useState(false);
  const wakeTimer = useRef(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setWaking(false);
    wakeTimer.current = setTimeout(() => setWaking(true), WAKE_THRESHOLD_MS);
    try {
      const res = await authApi.login(form);
      login(res.data);
      const role = res.data.role;
      if (role === "ADMIN") navigate("/admin");
      else if (role === "WARDEN") navigate("/warden");
      else navigate("/student");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your credentials.");
    } finally {
      clearTimeout(wakeTimer.current);
      setWaking(false);
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo-wrap">
          <img src={kiitLogo} alt="KIIT logo" />
        </div>
        <h1>KIIT MODO - A Grievance Portal for all KIIT Students</h1>
        <p className="subtitle">Sign in to report Hostel or Campus related issues</p>
        {error && <div className="error-banner">{error}</div>}
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@kiit.ac.in"
          />
          <label>Password</label>
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
          />
          <button type="submit" disabled={loading}>
            {loading && <span className="btn-spinner" />}
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <WakeBanner show={waking} />
        <p className="switch-link">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
