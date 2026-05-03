import { useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const initials = user.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <div className="sidebar">
      {/* brand */}
      <div style={{
        padding: "24px 20px 20px",
        borderBottom: "1px solid var(--border)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "linear-gradient(135deg, #4f6ef7, #7b9cff)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "16px", flexShrink: 0
          }}>
            👤
          </div>
          <span style={{ fontWeight: 700, fontSize: "15px", color: "var(--text-primary)" }}>
            UserPanel
          </span>
        </div>
      </div>

      {/* nav links */}
      <nav style={{ padding: "16px 12px", flex: 1 }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "10px",
          padding: "10px 12px", borderRadius: "8px",
          background: "rgba(79, 110, 247, 0.12)",
          border: "1px solid rgba(79, 110, 247, 0.2)",
          color: "var(--accent)", fontSize: "13px", fontWeight: 600,
          cursor: "pointer"
        }}>
          <span>⊞</span> Dashboard
        </div>

        <div style={{ marginTop: "4px" }}>
          {[
            { icon: "👥", label: "Users" },
            { icon: "📊", label: "Analytics" },
            { icon: "⚙", label: "Settings" },
          ].map((item) => (
            <div key={item.label} style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "10px 12px", borderRadius: "8px",
              color: "var(--text-muted)", fontSize: "13px", fontWeight: 500,
              cursor: "not-allowed", marginTop: "2px",
              opacity: 0.5
            }}>
              <span>{item.icon}</span> {item.label}
            </div>
          ))}
        </div>
      </nav>

      {/* user info + logout at bottom */}
      <div style={{
        padding: "16px",
        borderTop: "1px solid var(--border)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "50%",
            background: "linear-gradient(135deg, #4f6ef7 0%, #7b9cff 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "12px", fontWeight: 700, color: "#fff", flexShrink: 0
          }}>
            {initials}
          </div>
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)",
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {user.name}
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
              {user.role || "user"}
            </div>
          </div>
        </div>

        <button onClick={handleLogout} className="btn-ghost" style={{ width: "100%", fontSize: "13px", padding: "8px 12px" }}>
          ⟵ Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
