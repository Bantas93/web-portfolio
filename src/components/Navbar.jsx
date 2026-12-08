import ThemeToggle from "./ThemeTogle";

export default function Navbar({ theme, setTheme }) {
  return (
    <div className="navbar bg-base-100/90 backdrop-blur sticky top-0 z-50 border-b border-base-300 px-4 lg:px-12">
      <div className="flex-1">
        <a href="#" className="btn btn-ghost text-xl font-bold">
          Bantas<span className="text-primary">Syarif</span>
        </a>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 gap-1">
          <li>
            <a href="#dashboard">Dashboard</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
          <li>
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </li>
        </ul>
      </div>
    </div>
  );
}
