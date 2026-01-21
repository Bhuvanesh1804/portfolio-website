import { Award, CheckCircle } from 'lucide-react';

const certifications = [
  { name: 'Java Foundations', issuer: 'Oracle', color: 'blue' },
  { name: 'DBMS & DAA', issuer: 'CodeChef', color: 'purple' },
  { name: 'Soft Skills Development', issuer: 'NPTEL', color: 'pink' },
  { name: 'Java Foundations', issuer: 'Oracle', color: 'cyan' }
];

export default function Certifications() {
  const getColorClasses = (color: string) => {
    const colors: Record<string, { border: string; bg: string; text: string; checkBg: string }> = {
      blue: { border: 'border-blue-500/30 hover:border-blue-500/50', bg: 'from-blue-900/20 to-blue-800/10', text: 'text-blue-400', checkBg: 'bg-blue-500/20' },
      purple: { border: 'border-purple-500/30 hover:border-purple-500/50', bg: 'from-purple-900/20 to-purple-800/10', text: 'text-purple-400', checkBg: 'bg-purple-500/20' },
      pink: { border: 'border-pink-500/30 hover:border-pink-500/50', bg: 'from-pink-900/20 to-pink-800/10', text: 'text-pink-400', checkBg: 'bg-pink-500/20' },
      cyan: { border: 'border-cyan-500/30 hover:border-cyan-500/50', bg: 'from-cyan-900/20 to-cyan-800/10', text: 'text-cyan-400', checkBg: 'bg-cyan-500/20' }
    };
    return colors[color];
  };

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => {
            const colors = getColorClasses(cert.color);

            return (
              <div
                key={index}
                className={`group bg-gradient-to-br ${colors.bg} backdrop-blur-lg rounded-2xl p-6 border ${colors.border} transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-${cert.color}-500/20`}
              >
                <div className="flex items-start gap-4">
                  <div className={`${colors.checkBg} p-3 rounded-xl ${colors.text} group-hover:scale-110 transition-transform duration-300`}>
                    <Award size={28} />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:${colors.text} transition-colors duration-300">
                      {cert.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <CheckCircle size={16} className={colors.text} />
                      <span className="text-gray-400">{cert.issuer}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
