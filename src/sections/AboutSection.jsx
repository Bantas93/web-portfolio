import foto from "../assets/foto-profil.webp";
import cvPdf from "../assets/BantasSyarif_WebDeveloper.pdf";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-16 px-6 bg-base-200/60">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="space-y-2">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider">
            Profile
          </p>
          <h2 className="text-3xl font-bold">About Me</h2>
        </div>

        <div className="card bg-base-100 border border-base-300">
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Left */}
              <div className="space-y-5 text-base-content/85 leading-relaxed">
                <p>
                  An Information Systems fresh graduate with a 3.78 GPA and an
                  85% score from the Hacktiv8 Full-stack JavaScript Bootcamp.
                  Skilled in developing full-stack web applications using Vite,
                  ReactJS, Tailwind, ExpressJS, WebSocket, and NextJS.
                  Enthusiastic about contributing to the development of
                  high-quality web applications while continuously advancing
                  skills in software engineering.
                </p>

                <div className="pt-1 text-center md:text-start">
                  <a
                    href={cvPdf}
                    download="BantasSyarif_WebDeveloper.pdf"
                    className="btn btn-primary"
                  >
                    Download CV
                  </a>
                </div>
              </div>

              {/* Right */}
              <div className="flex justify-center p-10 md:p-20">
                <div className="aura text-primary rounded-full">
                  <img
                    src={foto}
                    alt="Bantas Syarif Hidayah Imantara"
                    className="contrast-125 w-full max-w-xs aspect-square object-cover object-top rounded-full border border-base-300 shadow-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
