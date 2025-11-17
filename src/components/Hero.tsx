export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-50 to-slate-100 py-20 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Front End Develper
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Building beautiful, user-centric applications with modern technologies.
            Passionate about clean code and exceptional user experiences.
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="#projects"
              className="bg-gray-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="bg-white text-gray-900 px-8 py-3 rounded-lg font-medium border-2 border-gray-900 hover:bg-gray-50 transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
