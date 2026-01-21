import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">
            Let's collaborate on something amazing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <a href="mailto:sankubhuvanesh@gmail.com"
             className="group bg-gradient-to-br from-blue-900/20 to-blue-800/10 backdrop-blur-lg rounded-2xl p-8 border border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-blue-500/30">
            <div className="flex items-center gap-4">
              <div className="bg-blue-500/20 p-4 rounded-xl text-blue-400 group-hover:scale-110 transition-transform duration-300">
                <Mail size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Email</h3>
                <p className="text-blue-400">sankubhuvanesh@gmail.com</p>
              </div>
            </div>
          </a>

          <a href="tel:+919346035073"
             className="group bg-gradient-to-br from-purple-900/20 to-purple-800/10 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-purple-500/30">
            <div className="flex items-center gap-4">
              <div className="bg-purple-500/20 p-4 rounded-xl text-purple-400 group-hover:scale-110 transition-transform duration-300">
                <Phone size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Phone</h3>
                <p className="text-purple-400">+91 9346035073</p>
              </div>
            </div>
          </a>

          <div className="group bg-gradient-to-br from-pink-900/20 to-pink-800/10 backdrop-blur-lg rounded-2xl p-8 border border-pink-500/30 hover:border-pink-500/50 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-pink-500/30">
            <div className="flex items-center gap-4">
              <div className="bg-pink-500/20 p-4 rounded-xl text-pink-400 group-hover:scale-110 transition-transform duration-300">
                <MapPin size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Location</h3>
                <p className="text-pink-400">Kadiri, Andhra Pradesh, India</p>
              </div>
            </div>
          </div>

          <div className="group bg-gradient-to-br from-cyan-900/20 to-cyan-800/10 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/30 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-cyan-500/30">
            <div className="flex items-center gap-4">
              <div className="bg-cyan-500/20 p-4 rounded-xl text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                <Send size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Social</h3>
                <div className="flex gap-4">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                     className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
                    <Github size={24} />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                     className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
                    <Linkedin size={24} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            <p className="text-gray-400 text-lg mb-2">
              Open to opportunities and collaborations
            </p>
            <p className="text-gray-500">
              Let's build something extraordinary together
            </p>
          </div>
        </div>
      </div>

      <footer className="mt-20 text-center text-gray-500 border-t border-white/10 pt-8">
        <p>© 2024 Sanku Bhuvanesh. All rights reserved.</p>
      </footer>
    </section>
  );
}
