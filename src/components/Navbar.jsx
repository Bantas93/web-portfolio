import ThemeToggle from "./ThemeTogle";

const navLinks = [
  { label: "Dashboard", href: "#dashboard" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ theme, setTheme }) {
  return (
    <div className="navbar bg-base-100/90 backdrop-blur sticky top-0 z-50 border-b border-base-300 px-4 lg:px-12">
      {/* Left */}
      <div className="flex-1">
        <a href="#" className="btn btn-ghost text-xl font-bold px-2">
          Bantas<span className="text-primary">Syarif</span>
        </a>
      </div>

      {/* Right */}
      <div className="flex-none flex items-center gap-1">
        {/* Horizontal menu */}
        <ul className="menu menu-horizontal px-1 gap-1 hidden md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <ThemeToggle theme={theme} setTheme={setTheme} />

        {/* Burger Menu */}
        <div className="dropdown dropdown-end md:hidden">
          <div
            tabIndex={0}
            role="button"
            aria-label="Buka menu navigasi"
            className="btn btn-ghost btn-square"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 border border-base-300 rounded-box z-50 mt-3 w-52 p-2 shadow-lg"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => document.activeElement?.blur()}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
