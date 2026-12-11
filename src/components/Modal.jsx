import { useRef } from "react";

export default function ProjectModal({ project }) {
  const modalRef = useRef(null);

  const handleOpen = () => {
    if (!project) return;
    modalRef.current?.showModal();
  };

  return (
    <>
      <button
        className="btn text-primary hover:bg-primary hover:text-secondary-content btn-xs"
        onClick={handleOpen}
      >
        See details →
      </button>

      <dialog ref={modalRef} className="modal modal-middle">
        <div className="modal-box max-w-5xl max-h-[95vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-bold text-xl tracking-widest">
                {project?.name || "Project Details"}
              </h3>
              <p className="text-sm mt-1 text-primary font-extrabold tracking-wider">
                {project?.role || "Developer"}
              </p>
            </div>
            {project?.date && (
              <span className="badge badge-primary shrink-0">
                {project.date}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="py-4 leading-relaxed whitespace-pre-line text-xs md:text-sm sm:text-base">
            {project?.description}
          </p>

          {/* Carousel */}
          <div className="mb-4 md:mb-10">
            <p className="text-xs font-extrabold uppercase tracking-wider opacity-60 mb-2">
              previews :
            </p>
            <div className="carousel h-60 w-full">
              {project.previews.map((preview) => {
                return (
                  <div className="carousel-item p-1 w-auto">
                    <img
                      src={preview}
                      alt="Pizza"
                      className="object-contain mx-auto"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Key Features */}
          {project?.keyFeatures?.length > 0 && (
            <div className="mb-6">
              <p className="text-xs font-extrabold uppercase tracking-wider opacity-60 mb-2">
                key features :
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs md:text-sm sm:text-base marker:text-primary">
                {project.keyFeatures.map((item, idx) => (
                  <li key={`${item}-${idx}`}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Responsibilities */}
          {project?.responsibilities?.length > 0 && (
            <div className="mb-6">
              <p className="text-xs font-extrabold uppercase tracking-wider opacity-60 mb-2">
                responsibilities :
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs md:text-sm sm:text-base marker:text-primary">
                {project.responsibilities.map((item, idx) => (
                  <li key={`${item}-${idx}`}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Tags */}
          {project?.tags?.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-wider opacity-60 mb-2">
                Tags
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="badge badge-outline badge-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tech Details */}
          {(project?.frontendTech ||
            project?.backendTech ||
            project?.deployment) && (
            <div className="text-primary border-primary border rounded-lg p-3.5 space-y-2 text-sm mb-4">
              {project?.frontendTech && (
                <div>
                  <span className="font-semibold">Frontend: </span>
                  <span className="opacity-85">{project.frontendTech}</span>
                </div>
              )}
              {project?.backendTech && (
                <div>
                  <span className="font-semibold">Backend: </span>
                  <span className="opacity-85">{project.backendTech}</span>
                </div>
              )}
              {project?.deployment && (
                <div>
                  <span className="font-semibold">Deployment: </span>
                  <span className="opacity-85">{project.deployment}</span>
                </div>
              )}
            </div>
          )}

          {/* Links */}
          <div className="flex flex-wrap gap-3 mt-2">
            {project?.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-primary"
              >
                Live Demo
              </a>
            )}
            {project?.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-ghost"
              >
                GitHub
              </a>
            )}
          </div>

          {/* Close Button */}
          <div className="modal-action mt-4">
            <form method="dialog">
              <button className="btn btn-sm">Close</button>
            </form>
          </div>
        </div>

        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </>
  );
}
