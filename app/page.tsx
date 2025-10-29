'use client';

import { Play, Award, Users, Video, Mail, Linkedin, Twitter, Youtube } from 'lucide-react';

export default function Home() {
  const projects = [
    {
      id: 1,
      title: "Cinematic Brand Commercial",
      category: "Commercial",
      duration: "2:30",
      thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 2,
      title: "Music Video - Urban Vibes",
      category: "Music Video",
      duration: "3:45",
      thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 3,
      title: "Documentary Short Film",
      category: "Documentary",
      duration: "12:15",
      thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 4,
      title: "Product Launch Video",
      category: "Corporate",
      duration: "1:45",
      thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 5,
      title: "Travel Vlog - Japan",
      category: "Vlog",
      duration: "8:20",
      thumbnail: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 6,
      title: "Event Highlights Reel",
      category: "Event",
      duration: "4:10",
      thumbnail: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
  ];

  const stats = [
    { icon: Video, value: "500+", label: "Projects Completed" },
    { icon: Users, value: "200+", label: "Happy Clients" },
    { icon: Award, value: "15+", label: "Awards Won" },
    { icon: Play, value: "10M+", label: "Total Views" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/50 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold gradient-text">VideoEdits Pro</h1>
          <div className="flex gap-6">
            <a href="#work" className="text-gray-300 hover:text-white transition">Work</a>
            <a href="#about" className="text-gray-300 hover:text-white transition">About</a>
            <a href="#contact" className="text-gray-300 hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-6xl md:text-8xl font-bold mb-6 gradient-text">
            Crafting Visual Stories
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Professional video editor specializing in cinematic storytelling, commercial content, and creative visual narratives
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="#work"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold hover:scale-105 transition transform"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/10 backdrop-blur rounded-full font-semibold border border-white/20 hover:bg-white/20 transition"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-black/30">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <stat.icon className="w-12 h-12 mx-auto mb-4 text-purple-400" />
              <div className="text-4xl font-bold mb-2 gradient-text">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-5xl font-bold mb-4 text-center gradient-text">Featured Projects</h3>
          <p className="text-center text-gray-400 mb-16 text-lg">
            A selection of my recent video editing work
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="video-card bg-gray-800/50 backdrop-blur rounded-2xl overflow-hidden border border-purple-500/20 cursor-pointer"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                    <Play className="w-16 h-16 text-white" />
                  </div>
                  <div className="absolute top-4 right-4 bg-black/70 px-3 py-1 rounded-full text-sm">
                    {project.duration}
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-purple-400 text-sm mb-2">{project.category}</div>
                  <h4 className="text-xl font-semibold mb-2">{project.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-black/30">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-5xl font-bold mb-8 gradient-text">About Me</h3>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            With over 8 years of experience in video editing and post-production, I bring stories to life through creative editing, color grading, and visual effects. I specialize in crafting compelling narratives that captivate audiences and deliver results for brands worldwide.
          </p>
          <p className="text-lg text-gray-400 leading-relaxed mb-12">
            My expertise spans across Adobe Premiere Pro, After Effects, DaVinci Resolve, and Final Cut Pro. I've worked with major brands, independent filmmakers, and content creators to produce high-quality video content that stands out.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-6 rounded-2xl border border-purple-500/30">
              <h4 className="text-2xl font-bold mb-3">Creative Vision</h4>
              <p className="text-gray-400">Transforming raw footage into compelling visual narratives</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-6 rounded-2xl border border-purple-500/30">
              <h4 className="text-2xl font-bold mb-3">Technical Excellence</h4>
              <p className="text-gray-400">Mastery of industry-standard editing software and techniques</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-6 rounded-2xl border border-purple-500/30">
              <h4 className="text-2xl font-bold mb-3">Client Focus</h4>
              <p className="text-gray-400">Dedicated to delivering projects that exceed expectations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-5xl font-bold mb-8 gradient-text">Let's Create Together</h3>
          <p className="text-xl text-gray-300 mb-12">
            Have a project in mind? I'd love to hear about it and discuss how we can bring your vision to life.
          </p>

          <div className="bg-gray-800/50 backdrop-blur rounded-2xl p-8 md:p-12 border border-purple-500/20">
            <div className="flex flex-col md:flex-row gap-6 justify-center mb-8">
              <a
                href="mailto:contact@videoedits.pro"
                className="flex items-center gap-3 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-full transition"
              >
                <Mail className="w-5 h-5" />
                Email Me
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full transition border border-white/20"
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </div>

            <div className="flex gap-6 justify-center text-gray-400">
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-purple-500/20 bg-black/30">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 VideoEdits Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
