import React, { useState, useEffect } from 'react';
import { Mail, Phone, Github, Linkedin, ExternalLink, ChevronDown, Menu, X, Code, Database, Globe, Server } from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const skills = [
    { name: 'Frontend Development', level: 89, category: 'frontend', icon: <Code className="w-5 h-5" /> },
    { name: 'React.js', level: 89, category: 'frontend', icon: <Code className="w-5 h-5" /> },
    { name: 'JavaScript', level: 60, category: 'frontend', icon: <Code className="w-5 h-5" /> },
    { name: 'HTML/CSS', level: 92, category: 'frontend', icon: <Globe className="w-5 h-5" /> },
    { name: 'Supabase', level: 78, category: 'backend', icon: <Database className="w-5 h-5" /> },
    { name: 'Responsive Design', level: 90, category: 'design', icon: <Globe className="w-5 h-5" /> },
    { name: 'Next.js', level: 70, category: 'frontend', icon: <Server className="w-5 h-5" /> },
    { name: 'SQL Server', level: 30, category: 'Database', icon: <Code className="w-5 h-5" /> },
    { name: 'GitHub', level: 30, category: 'Tools & Platforms', icon: <Code className="w-5 h-5" /> },
    { name: 'Figma', level: 99, category: 'Tools & Platforms', icon: <Code className="w-5 h-5" /> },
    { name: 'Slack, Linear', level: 85, category: 'Tools & Platforms', icon: <Code className="w-5 h-5" /> },
    { name: 'Clerk', level: 50, category: 'backend', icon: <Code className="w-5 h-5" /> },
  ];

  const projects = [
    {
      title: 'YatriCab - Taxi Booking Platform',
      description: 'A comprehensive taxi booking web application with real-time booking functionality, user authentication, and responsive design.',
      tech: ['React', 'JavaScript', 'CSS3', 'Responsive Design'],
      liveUrl: 'https://yatricab.netlify.app/',
      image: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg'
    },
    {
      title: 'Wellness Healthcare Platform',
      description: 'A modern healthcare platform focusing on wellness services with appointment booking and health tracking features.',
      tech: ['React', 'Tailwind css', 'JavaScript', 'Responsive Design'],
      liveUrl: 'https://wellnes.netlify.app/',
      image: 'https://images.pexels.com/photos/305566/pexels-photo-305566.jpeg'
    },
  ];

  const experiences = [
    {
      position: 'Frontend Developer',
      company: 'Corporatehunt Pvt. Ltd.',
      period: '2024 - Present',
      description: 'Developing web applications using modern technologies including React, ASP.NET, and database systems. Leading frontend development initiatives and collaborating with cross-functional teams.'
    },
    {
      position: 'Full Stack Developer',
      company: 'IoTypes Pvt. Ltd',
      period: '2024 Freelancer Remote',
      description: 'Created responsive web interfaces and implemented user-friendly designs. Worked extensively with Next.js, JavaScript , Next.js, Typescript, Responsive Design, Twilio APIs, Supabase, TailwindCSS frameworks to deliver high-quality web experiences.'
    },
    {
      position: 'Frontend Developer',
      company: 'AASAAR TECHKNOWLOGY PVT LTD RIDE EVEE',
      period: '2023 Freelancer Remote',
      description: '•Developed a responsive web application for a live project with RIDE EVEE. Created an intercity cab service platform using React.js, MongoDB, and Figma for UI design'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-2xl' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Archana Sahu
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-purple-400 ${
                    activeSection === item.toLowerCase() ? 'text-purple-400' : 'text-gray-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800/95 backdrop-blur-lg border-t border-slate-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`block px-3 py-2 text-base font-medium transition-colors duration-200 hover:text-purple-400 ${
                    activeSection === item.toLowerCase() ? 'text-purple-400' : 'text-gray-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-slate-900 to-cyan-900/20"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Archana Sahu
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-fade-in-up animation-delay-200">
              Frontend Developer & Full Stack Developer 
            </p>
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto animate-fade-in-up animation-delay-400">
              Passionate about creating exceptional web experiences with modern technologies. 
              Specialized in React, Next.js, Supabase, Slack and responsive design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
              <button 
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
              >
                View My Work
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 border-2 border-purple-500 text-purple-400 font-semibold rounded-lg hover:bg-purple-500 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-1 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate Full Stack Developer with expertise in modern web technologies. 
                My journey in web development started with a curiosity about how websites work, 
                and it has evolved into a deep love for creating digital experiences that matter.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                With strong foundations in frontend development, I enjoy the 
                complete process of bringing ideas to life - from initial concept and design 
                to deployment and maintenance.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community.
              </p>
              
              <div className="flex flex-wrap gap-4 mt-8">
                <a
                  href="mailto:archanasahu14325@gmail.com"
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors duration-200"
                >
                  <Mail className="w-4 h-4 text-purple-400" />
                  <span>Email</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/archana-sahu-2047962a0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors duration-200"
                >
                  <Linkedin className="w-4 h-4 text-cyan-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/ArchanaCoding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors duration-200"
                >
                  <Github className="w-4 h-4 text-gray-400" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={skill.name} className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-purple-500/30 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-purple-400">
                    {skill.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{skill.name}</h3>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-cyan-500 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <div className="text-right mt-2 text-sm text-gray-400">
                  {skill.level}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={project.title} className="bg-slate-800/80 backdrop-blur-sm rounded-lg overflow-hidden border border-slate-700 hover:border-purple-500/30 transition-all duration-300 transform hover:scale-105">
                <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${project.image})` }}>
                  <div className="h-full bg-slate-900/80 flex items-center justify-center">
                    <h3 className="text-xl font-bold text-center px-4">{project.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-300 mb-4 text-sm">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors duration-200"
                  >
                    <span>View Live</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto"></div>
          </div>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-purple-500/30 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-purple-400">{exp.position}</h3>
                      <h4 className="text-lg text-cyan-400">{exp.company}</h4>
                    </div>
                    <div className="text-gray-400 text-sm mt-2 md:mt-0">
                      {exp.period}
                    </div>
                  </div>
                  <p className="text-gray-300">{exp.description}</p>
                </div>
                
                {index < experiences.length - 1 && (
                  <div className="absolute left-6 top-full w-px h-8 bg-gradient-to-b from-purple-500 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto"></div>
          </div>
          
          <div className="space-y-8">
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-purple-500/30 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-purple-400">Master</h3>
                  <h4 className="text-lg text-cyan-400">Full Stack development / Financial Accounting</h4>
                  <p className="text-gray-400">Mumbai University</p>
                </div>
                <div className="text-gray-400 text-sm mt-2 md:mt-0">
                  2021 - 2024
                </div>
              </div>
            </div>
            
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-purple-500/30 transition-all duration-300">
              <h3 className="text-xl font-bold text-purple-400 mb-4">Certifications & Courses</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Master In Full Stack Web Development - Offline Course from IT Vedant</li>
                <li>• React - Online Course</li>
                 <li>• Responsive Web Design - FreeCodeCamp</li>
                <li>• ASP.NET Core Development - Microsoft Learn Basic</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto"></div>
            <p className="text-lg text-gray-300 mt-6">
              I'm always open to discussing new opportunities and interesting projects.
            </p>
          </div>
          
          <div className="">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-purple-400">Contact Information</h3>
                <div className="space-y-4">
                  <a
                    href="mailto:archanasahu14325@gmail.com"
                    className="flex items-center gap-4 p-4 bg-slate-800/80 rounded-lg hover:bg-slate-700/80 transition-colors duration-200"
                  >
                    <Mail className="w-6 h-6 text-purple-400" />
                    <div>
                      <div className="font-medium">Email</div>
                      <div className="text-gray-400">archanasahu14325@gmail.com</div>
                    </div>
                  </a>
                  
                  <a
                    href="tel:7387217480"
                    className="flex items-center gap-4 p-4 bg-slate-800/80 rounded-lg hover:bg-slate-700/80 transition-colors duration-200"
                  >
                    <Phone className="w-6 h-6 text-cyan-400" />
                    <div>
                      <div className="font-medium">Phone</div>
                      <div className="text-gray-400">+91 7387217480</div>
                    </div>
                  </a>
                  
                  <a
                    href="https://www.linkedin.com/in/archana-sahu-2047962a0/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-slate-800/80 rounded-lg hover:bg-slate-700/80 transition-colors duration-200"
                  >
                    <Linkedin className="w-6 h-6 text-blue-400" />
                    <div>
                      <div className="font-medium">LinkedIn</div>
                      <div className="text-gray-400">Connect with me</div>
                    </div>
                  </a>
                  
                  <a
                    href="https://github.com/ArchanaCoding"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-slate-800/80 rounded-lg hover:bg-slate-700/80 transition-colors duration-200"
                  >
                    <Github className="w-6 h-6 text-gray-400" />
                    <div>
                      <div className="font-medium">GitHub</div>
                      <div className="text-gray-400">View my repositories</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-700">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 Archana Sahu. Built with React and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;