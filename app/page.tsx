export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 text-gray-900">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-600">Ankit Kumar</h1>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">Home</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
              <a href="#projects" className="text-gray-700 hover:text-blue-600 transition-colors">Projects</a>
              <a href="#experience" className="text-gray-700 hover:text-blue-600 transition-colors">Experience</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
            </div>
            <div className="md:hidden">
              <button className="text-gray-700 hover:text-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="flex flex-col items-center justify-center min-h-screen px-4 pt-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Ankit Kumar</h1>
          <p className="text-xl text-gray-600 mb-8">Python & Django Developer | Web Development Enthusiast</p>
          <p className="text-lg max-w-2xl mx-auto text-gray-700">
            Passionate and self-driven developer exploring the world of web development and full-stack applications.
            Building dynamic web apps and contributing to open-source projects.
          </p>
          <div className="mt-8">
            <a href="#contact" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors mr-4">
              Get In Touch
            </a>
            <a href="#projects" className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors">
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg leading-relaxed mb-6 text-gray-700">
                Hi! I'm Ankit Kumar, a passionate and self-driven Python & Django developer currently exploring
                the world of web development and full-stack applications. I specialize in building dynamic
                web apps using Django and writing clean, maintainable Python code.
              </p>
              <p className="text-lg leading-relaxed mb-6 text-gray-700">
                My goal is to contribute to open-source projects and work with top tech companies or exciting startups.
                I'm currently learning real-world Django projects, responsive front-end design with HTML, CSS, and JavaScript,
                and tools like VS Code, Git, and WSL.
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                When I'm not coding, I enjoy listening to music, reading tech blogs, and experimenting with design ideas.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl">
              <h3 className="text-2xl font-semibold mb-6 text-gray-800">Skills & Technologies</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">Python</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">Django</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-700">HTML</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                  <span className="text-gray-700">CSS</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-700">JavaScript</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-gray-700">Git</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-700">GitHub</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                  <span className="text-gray-700">VS Code</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-white text-4xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">My First Portfolio Project</h3>
              <p className="text-gray-600 mb-4">
                A makeup-related project showcasing web development skills and creative design.
                Built with modern web technologies and deployed on GitHub Pages.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">HTML</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">CSS</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">JavaScript</span>
              </div>
              <div className="flex gap-4">
                <a href="https://github.com/ankit1350/makeup_project" className="text-blue-600 hover:text-blue-800 font-medium">GitHub</a>
                <a href="https://ankit1350.github.io/skills-github-pages/" className="text-blue-600 hover:text-blue-800 font-medium">Live Demo</a>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-full h-48 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-white text-4xl">📝</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Django Blog Application</h3>
              <p className="text-gray-600 mb-4">
                A full-featured blog application built with Django, featuring user authentication,
                post management, and responsive design.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Django</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Python</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">SQLite</span>
              </div>
              <div className="flex gap-4">
                <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">GitHub</a>
                <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Live Demo</a>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-full h-48 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-white text-4xl">📧</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Contact Form Service</h3>
              <p className="text-gray-600 mb-4">
                A Django-based contact form service with email integration and form validation.
                Perfect for business websites and client communication.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Django</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Email</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Validation</span>
              </div>
              <div className="flex gap-4">
                <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">GitHub</a>
                <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Live Demo</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Experience & Education</h2>
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-xl border border-gray-100">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-800">Self-Taught Developer</h3>
                <span className="text-gray-600 bg-white px-3 py-1 rounded-full text-sm">2023 - Present</span>
              </div>
              <p className="text-gray-700 mb-4">
                Passionate self-learner focusing on Python and Django development. Building real-world projects
                and continuously expanding knowledge in web development technologies.
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Developed multiple Django applications including blogs and contact forms</li>
                <li>Mastered version control with Git and GitHub</li>
                <li>Learned responsive web design with HTML, CSS, and JavaScript</li>
                <li>Exploring full-stack development and modern web technologies</li>
              </ul>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-xl border border-gray-100">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-800">Computer Science Student</h3>
                <span className="text-gray-600 bg-white px-3 py-1 rounded-full text-sm">Ongoing</span>
              </div>
              <p className="text-gray-700 mb-4">
                Currently pursuing Computer Science education with focus on practical application
                and real-world problem solving.
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Learning fundamental computer science concepts</li>
                <li>Applying theoretical knowledge to practical projects</li>
                <li>Developing problem-solving and analytical skills</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-800">Get In Touch</h2>
          <p className="text-lg text-gray-600 mb-8">
            I'm always interested in new opportunities, collaborations, and connecting with fellow developers.
            Feel free to reach out!
          </p>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h3 className="text-xl font-semibold mb-6 text-gray-800">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600">📧</span>
                  </div>
                  <a href="mailto:ankit.kr.e9@gmail.com" className="text-gray-700 hover:text-blue-600 transition-colors">
                    ankit.kr.e9@gmail.com
                  </a>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600">📱</span>
                  </div>
                  <span className="text-gray-700">Available for opportunities</span>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h3 className="text-xl font-semibold mb-6 text-gray-800">Social Links</h3>
              <div className="grid grid-cols-2 gap-4">
                <a href="https://github.com/ankit1350" className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">🐙</span>
                  </div>
                  <span className="text-gray-700 font-medium">GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/ankit-kumar-21ba4332a/" className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">💼</span>
                  </div>
                  <span className="text-blue-700 font-medium">LinkedIn</span>
                </a>
                <a href="https://instagram.com/ankit.1kr" className="flex items-center space-x-3 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors">
                  <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">📷</span>
                  </div>
                  <span className="text-pink-700 font-medium">Instagram</span>
                </a>
                <a href="mailto:ankit.kr.e9@gmail.com" className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
                  <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✉️</span>
                  </div>
                  <span className="text-red-700 font-medium">Email</span>
                </a>
              </div>
            </div>
          </div>
          <div>
            <a
              href="mailto:ankit.kr.e9@gmail.com"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 inline-block font-semibold"
            >
              Send Me a Message
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-4">&copy; 2024 Ankit Kumar. Built with Next.js and Tailwind CSS.</p>
          <div className="flex justify-center space-x-6">
            <a href="https://github.com/ankit1350" className="text-gray-400 hover:text-white transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/ankit-kumar-21ba4332a/" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
            <a href="mailto:ankit.kr.e9@gmail.com" className="text-gray-400 hover:text-white transition-colors">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
