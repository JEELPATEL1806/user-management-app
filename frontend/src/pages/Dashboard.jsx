import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import UserForm from "../components/UserForm";
import Toast from "../components/Toast";
import API from "../utils/api";
import socket from "../utils/socket";

function StatCard({ label, value, icon, color }) {
  return (
    <div className="stat-card" style={{ "--accent": color }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
        <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.06em",
          textTransform: "uppercase", color: "var(--text-muted)" }}>
          {label}
        </span>
        <span style={{ fontSize: "20px" }}>{icon}</span>
      </div>
      <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--text-primary)" }}>
        {value}
      </div>
    </div>
  );
}

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "" });
  const [searchQuery, setSearchQuery] = useState("");

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 4000);
  };

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      showToast("Failed to load users", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();

    socket.on("user_added", (data) => {
      showToast("🔔 " + data.message);
      fetchUsers();
    });
    socket.on("user_deleted", (data) => {
      showToast("🔔 " + data.message, "error");
      fetchUsers();
    });

    return () => {
      socket.off("user_added");
      socket.off("user_deleted");
    };
  }, []);

  const handleAddUser = async (formData) => {
    try {
      await API.post("/users", formData);
      setShowForm(false);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to add user", "error");
    }
  };

  const handleUpdateUser = async (formData) => {
    try {
      await API.put(`/users/${editUser._id}`, formData);
      showToast("User updated successfully");
      setEditUser(null);
      fetchUsers();
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to update user", "error");
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await API.delete(`/users/${id}`);
    } catch (err) {
      showToast("Failed to delete user", "error");
    }
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const adminCount = users.filter((u) => u.role === "admin").length;

  return (
    <div style={{ display: "flex" }}>
      <Navbar />

      <div className="main-content" style={{ flex: 1 }}>
        <Toast message={toast.message} type={toast.type}
          onClose={() => setToast({ message: "", type: "" })} />

        {/* top header */}
        <div style={{
          padding: "24px 32px",
          borderBottom: "1px solid var(--border)",
          background: "var(--bg-card)",
          display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          <div>
            <h1 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>
              Dashboard
            </h1>
            <p style={{ fontSize: "13px", color: "var(--text-muted)", margin: "2px 0 0" }}>
              Manage your users and settings
            </p>
          </div>
          <button
            className="btn-primary"
            onClick={() => { setShowForm(true); setEditUser(null); }}
          >
            + Add User
          </button>
        </div>

        <div style={{ padding: "28px 32px" }}>
          {/* stat cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
            <StatCard label="Total Users" value={users.length} icon="👥" color="#4f6ef7" />
            <StatCard label="Admins" value={adminCount} icon="🛡" color="#f7a84f" />
            <StatCard label="Regular Users" value={users.length - adminCount} icon="👤" color="#4fcc8a" />
          </div>

          {/* add/edit form panel */}
          {(showForm || editUser) && (
            <div className="card fade-up" style={{ padding: "24px", marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <h2 style={{ fontSize: "15px", fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>
                  {editUser ? `Edit User — ${editUser.name}` : "Add New User"}
                </h2>
                <button
                  onClick={() => { setShowForm(false); setEditUser(null); }}
                  style={{
                    background: "none", border: "none", color: "var(--text-muted)",
                    cursor: "pointer", fontSize: "20px", padding: 0, lineHeight: 1
                  }}
                >
                  ×
                </button>
              </div>
              <UserForm
                initialData={editUser}
                onSubmit={editUser ? handleUpdateUser : handleAddUser}
                onCancel={() => { setShowForm(false); setEditUser(null); }}
              />
            </div>
          )}

          {/* table card */}
          <div className="card" style={{ overflow: "hidden" }}>
            {/* table toolbar */}
            <div style={{
              padding: "16px 20px",
              borderBottom: "1px solid var(--border)",
              display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px"
            }}>
              <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>
                All Users
                <span style={{
                  marginLeft: "8px", fontSize: "11px", fontWeight: 600,
                  background: "rgba(79,110,247,0.15)", color: "var(--accent)",
                  padding: "2px 8px", borderRadius: "20px"
                }}>
                  {filtered.length}
                </span>
              </span>
              <input
                className="input"
                style={{ maxWidth: "240px", padding: "8px 12px", fontSize: "13px" }}
                type="text"
                placeholder="🔍  Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* table */}
            <div style={{ overflowX: "auto" }}>
              {loading ? (
                <div style={{
                  textAlign: "center", padding: "60px 20px",
                  color: "var(--text-muted)", fontSize: "14px"
                }}>
                  Loading users...
                </div>
              ) : filtered.length === 0 ? (
                <div style={{
                  textAlign: "center", padding: "60px 20px",
                  color: "var(--text-muted)", fontSize: "14px"
                }}>
                  {searchQuery ? "No users match your search." : "No users yet. Add your first one!"}
                </div>
              ) : (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Role</th>
                      <th>Joined</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((user, index) => (
                      <tr key={user._id}>
                        <td>
                          <span style={{ color: "var(--text-muted)", fontSize: "12px" }}>
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <div style={{
                              width: "30px", height: "30px", borderRadius: "50%",
                              background: "linear-gradient(135deg, #4f6ef7, #7b9cff)",
                              display: "flex", alignItems: "center", justifyContent: "center",
                              fontSize: "11px", fontWeight: 700, color: "#fff", flexShrink: 0
                            }}>
                              {user.name.slice(0, 2).toUpperCase()}
                            </div>
                            <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                              {user.name}
                            </span>
                          </div>
                        </td>
                        <td>
                          <span className="mono" style={{ color: "var(--text-secondary)" }}>
                            {user.email}
                          </span>
                        </td>
                        <td style={{ color: "var(--text-secondary)" }}>
                          {user.phone || <span style={{ color: "var(--text-muted)" }}>—</span>}
                        </td>
                        <td>
                          <span className={`badge ${user.role === "admin" ? "badge-admin" : "badge-user"}`}>
                            {user.role}
                          </span>
                        </td>
                        <td style={{ color: "var(--text-muted)", fontSize: "12px" }}>
                          {new Date(user.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric", month: "short", year: "numeric"
                          })}
                        </td>
                        <td>
                          <div style={{ display: "flex", gap: "6px" }}>
                            <button
                              className="btn-edit"
                              onClick={() => {
                                setEditUser(user);
                                setShowForm(false);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                            >
                              Edit
                            </button>
                            <button
                              className="btn-danger"
                              onClick={() => handleDelete(user._id, user.name)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
