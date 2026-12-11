import Modal from "../components/Modal";
import { projects } from "../data/portofolioData";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 py-16 px-6 max-w-5xl mx-auto"
    >
      <div className="space-y-2 mb-10">
        <p className="text-primary font-semibold text-sm uppercase tracking-wider">
          Portfolio
        </p>
        <h2 className="text-3xl font-bold">Projects</h2>
      </div>

      <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
        {projects.map((project, index) => (
          <li key={project.title ?? project.name} className="group">
            {index !== 0 && <hr className="bg-primary" />}

            {/* Timeline */}
            <div className="timeline-middle">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5 text-primary"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                  clipRule="evenodd"
                />
              </svg>
            </div>

            {/* Left */}
            <div className="timeline-start md:text-end mb-2 md:mb-10 md:me-5 flex flex-col md:items-end gap-3">
              <time className="font-mono text-sm font-semibold text-primary">
                {project.date}
              </time>
              <figure>
                <img
                  src={
                    project.image ||
                    "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                  }
                  alt="Shoes"
                  className="hidden md:block opacity-0 md:group-hover:opacity-100 transition-opacity duration-700 ease-out pointer-events-none w-125 h-60 object-contain rounded-xl border border-base-300 shadow-md"
                />
              </figure>
            </div>

            {/* Right */}
            <div className="timeline-end mb-10 w-full md:ms-5 ">
              <div className="card bg-base-200 border border-base-300">
                <figure>
                  <img
                    src={
                      project.image ||
                      "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                    }
                    alt={project.name}
                    className="md:hidden w-125 h-60 object-contain"
                  />
                </figure>
                <div className="card-body p-5">
                  <h3 className="card-title text-lg">{project.name}</h3>
                  <h6 className="card-title text-sm text-primary">
                    Role : {project.role}
                  </h6>
                  <p className="text-sm text-base-content/80">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="badge badge-outline badge-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {/* Link */}
                  <div className="card-actions justify-around mt-4">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-xs"
                      >
                        GitHub →
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-xs"
                      >
                        Live Demo
                      </a>
                    )}
                    <Modal project={project} />
                  </div>
                </div>
              </div>
            </div>
            {index !== projects.length - 1 && <hr className="bg-primary" />}
          </li>
        ))}
      </ul>
    </section>
  );
}
