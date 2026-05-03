function Toast({ message, type, onClose }) {
  if (!message) return null;

  return (
    <div className={`toast ${type === "error" ? "toast-error" : "toast-success"}`}>
      <span>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: "none", border: "none", cursor: "pointer",
          color: "inherit", fontSize: "18px", lineHeight: 1, opacity: 0.7,
          padding: 0, flexShrink: 0
        }}
      >
        ×
      </button>
    </div>
  );
}

export default Toast;
