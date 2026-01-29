export default function ThemeToggle() {
  function toggleTheme() {
    document.body.classList.toggle("dark");
  }

  return (
    <button
      data-testid="theme-toggle"
      onClick={toggleTheme}
      style={{
        padding: "8px 14px",
        margin: "10px",
        background: "#000",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
      }}
    >
      🌙 Toggle Theme
    </button>
  );
}
