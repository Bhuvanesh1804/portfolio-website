import { Code2, Database, Globe, Wrench, MessageSquare, Languages } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: ['Java', 'SQL'],
    color: 'blue'
  },
  {
    title: 'Frontend Technologies',
    icon: Globe,
    skills: ['HTML', 'CSS'],
    color: 'purple'
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['MySQL', 'PostgreSQL'],
    color: 'pink'
  },
  {
    title: 'Tools & Technologies',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code', 'JDBC'],
    color: 'cyan'
  },
  {
    title: 'Soft Skills',
    icon: MessageSquare,
    skills: ['Critical Thinking', 'Problem Solving', 'Communication'],
    color: 'green'
  },
  {
    title: 'Languages Known',
    icon: Languages,
    skills: ['English', 'Telugu'],
    color: 'orange'
  }
];

export default function Skills() {
  const getColorClasses = (color: string) => {
    const colors: Record<string, { border: string; bg: string; text: string; glow: string }> = {
      blue: { border: 'border-blue-500/20 hover:border-blue-500/40', bg: 'from-blue-900/30 to-blue-800/20', text: 'text-blue-400', glow: 'hover:shadow-blue-500/20' },
      purple: { border: 'border-purple-500/20 hover:border-purple-500/40', bg: 'from-purple-900/30 to-purple-800/20', text: 'text-purple-400', glow: 'hover:shadow-purple-500/20' },
      pink: { border: 'border-pink-500/20 hover:border-pink-500/40', bg: 'from-pink-900/30 to-pink-800/20', text: 'text-pink-400', glow: 'hover:shadow-pink-500/20' },
      cyan: { border: 'border-cyan-500/20 hover:border-cyan-500/40', bg: 'from-cyan-900/30 to-cyan-800/20', text: 'text-cyan-400', glow: 'hover:shadow-cyan-500/20' },
      green: { border: 'border-green-500/20 hover:border-green-500/40', bg: 'from-green-900/30 to-green-800/20', text: 'text-green-400', glow: 'hover:shadow-green-500/20' },
      orange: { border: 'border-orange-500/20 hover:border-orange-500/40', bg: 'from-orange-900/30 to-orange-800/20', text: 'text-orange-400', glow: 'hover:shadow-orange-500/20' }
    };
    return colors[color];
  };

  return (
    <section className="py-20 px-4 relative bg-gradient-to-b from-black via-gray-900/50 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const colors = getColorClasses(category.color);
            const Icon = category.icon;

            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${colors.bg} backdrop-blur-lg rounded-2xl p-6 border ${colors.border} transition-all duration-300 hover:scale-105 ${colors.glow} shadow-xl`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 bg-white/5 rounded-xl ${colors.text}`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-3 py-1 bg-white/10 ${colors.text} rounded-full text-sm border ${colors.border} backdrop-blur-sm`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
