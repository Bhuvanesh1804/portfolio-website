import { ExternalLink, Database, Brain, Shield } from 'lucide-react';

const projects = [
  {
    title: 'Student Management System',
    description: 'Developed a database-driven student management system managing records for 1,000+ students with optimized CRUD operations.',
    technologies: ['Java', 'JDBC', 'SQL'],
    icon: Database,
    color: 'blue',
    highlights: [
      'Implemented CRUD operations with JDBC and MySQL',
      'Optimized database schema, reducing redundancy by 15%',
      'Managed 1,000+ student records efficiently'
    ]
  },
  {
    title: 'AI-Driven Sign and Voice Translation Framework',
    description: 'Built a CNN-based gesture recognition system with real-time translation capabilities through a Django web interface.',
    technologies: ['Python', 'TensorFlow', 'Django'],
    icon: Brain,
    color: 'purple',
    highlights: [
      'Implemented CNN-based gesture recognition',
      'Achieved 92% accuracy in gesture detection',
      'Built Django web interface for real-time translation'
    ]
  },
  {
    title: 'URL Phishing & Email Spam Detection',
    description: 'Designed a comprehensive phishing detection pipeline using machine learning classification models with REST API integration.',
    technologies: ['Python', 'scikit-learn', 'Flask'],
    icon: Shield,
    color: 'pink',
    highlights: [
      'Designed ML classification models for phishing detection',
      'Integrated REST API for scalable deployment',
      'Built comprehensive spam detection pipeline'
    ]
  }
];

export default function Projects() {
  const getColorClasses = (color: string) => {
    const colors: Record<string, { border: string; bg: string; text: string; iconBg: string }> = {
      blue: { border: 'border-blue-500/30', bg: 'from-blue-900/20 to-blue-800/10', text: 'text-blue-400', iconBg: 'bg-blue-500/20' },
      purple: { border: 'border-purple-500/30', bg: 'from-purple-900/20 to-purple-800/10', text: 'text-purple-400', iconBg: 'bg-purple-500/20' },
      pink: { border: 'border-pink-500/30', bg: 'from-pink-900/20 to-pink-800/10', text: 'text-pink-400', iconBg: 'bg-pink-500/20' }
    };
    return colors[color];
  };

  return (
    <section className="py-20 px-4 relative bg-gradient-to-b from-black via-gray-900/50 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => {
            const colors = getColorClasses(project.color);
            const Icon = project.icon;

            return (
              <div
                key={index}
                className={`group bg-gradient-to-br ${colors.bg} backdrop-blur-lg rounded-3xl p-8 md:p-10 border ${colors.border} hover:border-${project.color}-500/50 transition-all duration-500 hover:scale-[1.02] shadow-xl hover:shadow-2xl hover:shadow-${project.color}-500/20`}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className={`flex-shrink-0 w-20 h-20 ${colors.iconBg} rounded-2xl flex items-center justify-center ${colors.text} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={40} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:${colors.text} transition-colors duration-300">
                        {project.title}
                      </h3>
                      <a href="#" className={`${colors.text} hover:scale-110 transition-transform duration-300`}>
                        <ExternalLink size={24} />
                      </a>
                    </div>

                    <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className={`px-4 py-2 bg-white/5 ${colors.text} rounded-full text-sm border ${colors.border} backdrop-blur-sm font-medium`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {project.highlights.map((highlight, highlightIndex) => (
                        <li key={highlightIndex} className="flex items-start gap-2 text-gray-400">
                          <span className={`${colors.text} mt-1`}>▸</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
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
