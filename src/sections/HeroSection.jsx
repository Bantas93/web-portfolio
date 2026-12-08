import { techStacks } from "../data/portofolioData";

export default function HeroSection() {
  return (
    <section
      id="dashboard"
      className="relative isolate overflow-hidden scroll-mt-20 py-16 lg:py-24 px-6"
    >
      {/* Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="animate-orb-slow absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary/35 opacity-40 blur-md" />
        <div className="animate-orb-slow absolute -top-15 -left-24 h-80 w-80 rounded-full bg-primary/35 opacity-40 blur-md" />
        <div className="animate-orb-reverse absolute top-1/4 -right-20 h-80 w-80 rounded-full bg-secondary/35 opacity-40 blur-md" />
        <div className="animate-orb-slow absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-accent/35 opacity-40 blur-md" />
        <div className="animate-orb-slow absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-accent/35 opacity-40 blur-md" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-30 items-center">
        {/* Left */}
        <div className="space-y-5">
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
            Halo, I'm{" "}
            <span className="text-primary">Bantas Syarif Hidayah Imantara</span>
          </h1>
          <p className="text-base-content/80 text-lg leading-relaxed">
            Full-Stack JavaScript Developer with a strong foundation in
            Information Systems (3.78 GPA) and an 85% score from Hacktiv8.
            Proven track record building end-to-end web and mobile
            applications—from responsive interfaces to real-time features and
            cloud deployment—ready to ship reliable products and grow with
            engineering teams.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="#projects" className="btn btn-primary">
              Projects
            </a>
            <a href="#about" className="btn btn-outline">
              About
            </a>
          </div>
        </div>

        {/* Right */}
        <div className="card bg-base-200/90 backdrop-blur-xs border border-base-300 shadow-sm">
          <div className="card-body">
            <h2 className="card-title text-lg mb-2 text-primary">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {techStacks.map((tech) => (
                <span
                  key={tech.name}
                  className="badge badge-lg badge-outline bg-base-100 border-base-300 py-3.5 px-4 gap-2 font-medium"
                >
                  <span>{tech.name}</span>
                  <span className="text-xs opacity-65">• {tech.category}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
