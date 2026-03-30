export default function Projects() {
  return (
    <section  id="projects" className="py-16 md:py-20 bg-gray-900 text-white px-6 md:px-10">
      <h2 className="text-4xl font-bold mb-10">Projects</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="p-5 bg-black rounded-xl">
          <h3 className="p-5 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl hover:scale-105 transition hover:shadow-lg hover:shadow-blue-500/10 transition">
            Portfolio Website
          </h3>
          <p className="text-gray-400">
            A modern 3D portfolio built with React, Tailwind, and Three.js.
          </p>
        </div>

        <div className="p-5 bg-black rounded-xl">
          <h3 className="p-5 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl hover:scale-105 transition hover:shadow-lg hover:shadow-blue-500/10 transition">
            Digital Product Store
          </h3>
          <p className="text-gray-400">
            Automated system for selling digital products online.
          </p>
        </div>

        <div className="p-5 bg-black rounded-xl">
          <h3 className="p-5 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl hover:scale-105 transition hover:shadow-lg hover:shadow-blue-500/10 transition">
            WhatsApp Funnel
          </h3>
          <p className="text-gray-400">
            Lead generation system integrated with WhatsApp automation.
          </p>
        </div>
      </div>
    </section>
  );
}