import { Trophy, Code, Medal, Award } from 'lucide-react';

const achievements = [
  {
    title: 'Solved 1000+ Coding Problems',
    platform: 'CodeChef',
    icon: Code,
    color: 'blue',
    description: 'Demonstrated consistent problem-solving skills'
  },
  {
    title: 'Gold Badge Achievement',
    platform: 'CodeChef',
    icon: Medal,
    color: 'yellow',
    description: 'Earned for exceptional competitive coding performance'
  },
  {
    title: '2nd Prize - Research Paper',
    platform: 'Research Competition',
    icon: Trophy,
    color: 'purple',
    description: 'Awarded for outstanding research presentation'
  }
];

export default function Achievements() {
  const getColorClasses = (color: string) => {
    const colors: Record<string, { border: string; bg: string; text: string; iconBg: string; glow: string }> = {
      blue: { border: 'border-blue-500/30', bg: 'from-blue-900/20 to-blue-800/10', text: 'text-blue-400', iconBg: 'bg-blue-500/20', glow: 'hover:shadow-blue-500/30' },
      yellow: { border: 'border-yellow-500/30', bg: 'from-yellow-900/20 to-yellow-800/10', text: 'text-yellow-400', iconBg: 'bg-yellow-500/20', glow: 'hover:shadow-yellow-500/30' },
      purple: { border: 'border-purple-500/30', bg: 'from-purple-900/20 to-purple-800/10', text: 'text-purple-400', iconBg: 'bg-purple-500/20', glow: 'hover:shadow-purple-500/30' }
    };
    return colors[color];
  };

  return (
    <section className="py-20 px-4 relative bg-gradient-to-b from-black via-gray-900/50 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Achievements
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => {
            const colors = getColorClasses(achievement.color);
            const Icon = achievement.icon;

            return (
              <div
                key={index}
                className={`group bg-gradient-to-br ${colors.bg} backdrop-blur-lg rounded-3xl p-8 border ${colors.border} hover:border-${achievement.color}-500/50 transition-all duration-500 hover:scale-105 shadow-xl ${colors.glow}`}
              >
                <div className={`w-16 h-16 ${colors.iconBg} rounded-2xl flex items-center justify-center ${colors.text} mb-6 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <Icon size={32} />
                </div>

                <h3 className="text-xl font-bold text-white mb-2 text-center">
                  {achievement.title}
                </h3>

                <p className={`${colors.text} text-center font-semibold mb-3`}>
                  {achievement.platform}
                </p>

                <p className="text-gray-400 text-center text-sm">
                  {achievement.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
