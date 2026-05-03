import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../utils/api";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await API.post("/auth/register", formData);
      setSuccess("Account created! Redirecting...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg">
      <div className="dot-grid" />

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{
            width: "48px", height: "48px", borderRadius: "12px",
            background: "linear-gradient(135deg, #4f6ef7, #7b9cff)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px", fontSize: "22px"
          }}>
            👤
          </div>
          <h1 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>
            Create Account
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>
            Join UserPanel today
          </p>
        </div>

        <div className="card fade-up" style={{ padding: "32px" }}>
          {error && (
            <div style={{
              background: "var(--danger-bg)", border: "1px solid rgba(247,95,95,0.25)",
              color: "var(--danger)", borderRadius: "8px", padding: "10px 14px",
              fontSize: "13px", marginBottom: "20px"
            }}>
              ⚠ {error}
            </div>
          )}
          {success && (
            <div style={{
              background: "var(--success-bg)", border: "1px solid rgba(79,204,138,0.25)",
              color: "var(--success)", borderRadius: "8px", padding: "10px 14px",
              fontSize: "13px", marginBottom: "20px"
            }}>
              ✓ {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
              <div>
                <label className="form-label">Full Name</label>
                <input className="input" type="text" name="name" value={formData.name}
                  onChange={handleChange} required placeholder="John Doe" />
              </div>
              <div>
                <label className="form-label">Phone</label>
                <input className="input" type="text" name="phone" value={formData.phone}
                  onChange={handleChange} placeholder="9876543210" />
              </div>
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label className="form-label">Email address</label>
              <input className="input" type="email" name="email" value={formData.email}
                onChange={handleChange} required placeholder="you@example.com" />
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label className="form-label">Password</label>
              <input className="input" type="password" name="password" value={formData.password}
                onChange={handleChange} required placeholder="••••••••" />
            </div>

            <button type="submit" className="btn-primary" disabled={loading} style={{ width: "100%" }}>
              {loading ? "Creating account..." : "Create Account →"}
            </button>
          </form>

          <p style={{ textAlign: "center", fontSize: "13px", color: "var(--text-muted)", marginTop: "20px" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 600 }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
