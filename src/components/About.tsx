export default function About() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Professional Summary
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl hover:shadow-purple-500/20 transition-all duration-500">
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            B.Tech Computer Science undergraduate specializing in <span className="text-blue-400 font-semibold">Artificial Intelligence and Machine Learning</span>,
            with strong foundations in Java-based application development, databases, and data-driven problem solving.
            Experienced in building academic projects involving machine learning models, RESTful services, and database integration,
            with a focus on writing <span className="text-purple-400 font-semibold">clean, maintainable, and scalable code</span>.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300">
              <div className="text-4xl font-bold text-blue-400 mb-2">8.72</div>
              <div className="text-gray-400">CGPA</div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/20 p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
              <div className="text-4xl font-bold text-purple-400 mb-2">1000+</div>
              <div className="text-gray-400">Problems Solved</div>
            </div>
            <div className="bg-gradient-to-br from-pink-900/30 to-pink-800/20 p-6 rounded-2xl border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300">
              <div className="text-4xl font-bold text-pink-400 mb-2">3+</div>
              <div className="text-gray-400">Major Projects</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
