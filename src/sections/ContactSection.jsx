export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 py-16 px-6 bg-base-200/60">
      <div className="max-w-3xl mx-auto text-center space-y-5">
        <h2 className="text-3xl font-bold">Let's connect!</h2>
        <p className="text-base-content/80">
          Interested in discussing a project or a potential collaboration?
          Please get in touch with me via the link below.
        </p>
        <div className="flex justify-center flex-wrap gap-3 pt-2">
          <a href="mailto:bantaz.mtdn@gmail.com" className="btn btn-primary">
            Email
          </a>
          <a
            href="https://wa.me/6287780310045"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-success"
          >
            WhatsApp
          </a>
          <a
            href="https://github.com/Bantas93"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/bantas-syarif"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
