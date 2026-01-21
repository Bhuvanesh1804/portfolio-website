import { GraduationCap, MapPin, Calendar } from 'lucide-react';

export default function Education() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>

          <div className="relative">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50 z-10">
                <GraduationCap size={32} />
              </div>
            </div>

            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 max-w-4xl mx-auto">
              <div className="text-center md:text-left">
                <h3 className="text-3xl font-bold text-white mb-3">
                  Kalasalingam Academy of Research and Education
                </h3>
                <h4 className="text-xl text-blue-400 mb-4">
                  B.Tech in Computer Science (AI & ML)
                </h4>

                <div className="flex flex-wrap justify-center md:justify-start gap-6 mb-6 text-gray-300">
                  <div className="flex items-center gap-2">
                    <Calendar size={20} className="text-purple-400" />
                    <span>2022 – 2026</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={20} className="text-pink-400" />
                    <span>Tamil Nadu</span>
                  </div>
                </div>

                <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-2xl shadow-lg">
                  <div className="text-sm text-gray-200 mb-1">CGPA</div>
                  <div className="text-4xl font-bold text-white">8.72</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
