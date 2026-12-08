export default function ThemeToggle({ theme, setTheme }) {
  const isAlt = theme === "corporate";
  const handleToggle = () => {
    setTheme(isAlt ? "forest" : "corporate");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="btn btn-sm btn-outline"
      aria-label="Switch Theme"
    >
      {isAlt ? "Light" : "Dark"}
    </button>
  );
}
