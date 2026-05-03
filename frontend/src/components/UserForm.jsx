import { useState, useEffect } from "react";

function UserForm({ onSubmit, initialData, onCancel }) {
  const [formData, setFormData] = useState({
    name: "", email: "", password: "", phone: "", role: "user",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        email: initialData.email || "",
        password: "",
        phone: initialData.phone || "",
        role: initialData.role || "user",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isEdit = !!initialData;

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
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

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
        <div>
          <label className="form-label">Email</label>
          <input className="input" type="email" name="email" value={formData.email}
            onChange={handleChange} required placeholder="user@example.com" />
        </div>
        <div>
          <label className="form-label">Role</label>
          <select className="input" name="role" value={formData.role} onChange={handleChange}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      <div style={{ marginBottom: "24px" }}>
        <label className="form-label">
          {isEdit ? "New Password (leave blank to keep current)" : "Password"}
        </label>
        <input className="input" type="password" name="password" value={formData.password}
          onChange={handleChange} required={!isEdit} placeholder="••••••••" />
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button type="submit" className="btn-primary">
          {isEdit ? "Save Changes" : "Add User"}
        </button>
        <button type="button" className="btn-ghost" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default UserForm;
