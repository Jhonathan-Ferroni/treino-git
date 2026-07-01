export default function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#111827",
      }}
    >
      <button
        style={{
          padding: "14px 28px",
          border: "none",
          borderRadius: "999px",
          background: "linear-gradient(135deg, #00ff40, #ffffff)",
          color: "#fff",
          fontSize: "1rem",
          fontWeight: "700",
          cursor: "pointer",
          boxShadow: "0 10px 25px rgba(255, 255, 255, 0.35)",
          transition: "transform 0.2s ease",
        }}
      >
        Botão especial
      </button>
    </div>
  );
}
