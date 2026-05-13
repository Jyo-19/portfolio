import React from "react";
import profile from "./assets/profile.jpg";

export default function App() {
  const skills = [
    "Python",
    "React",
    "HTML",
    "CSS",
    "JavaScript",
    "Machine Learning",
    "OpenCV",
    "MediaPipe",
    "Scikit-learn",
    "GitHub",
  ];

  const projects = [
    {
      title: "Yoga Pose Detector",
      description:
        "AI-powered yoga pose detection system using OpenCV and MediaPipe for real-time posture tracking.",
      tech: "Python • OpenCV • MediaPipe",
    },
    {
      title: "Spam Email Classifier",
      description:
        "Machine learning model to classify spam and non-spam emails using Scikit-learn.",
      tech: "Python • Scikit-learn • Pandas",
    },
    {
      title: "Chatbot",
      description:
        "Interactive chatbot project developed using Python for handling user queries.",
      tech: "Python",
    },
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="relative mb-10 group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition duration-500"></div>

          <img
            src={profile}
            alt="Sai Jyothika"
          className="relative w-48 h-48 md:w-60 md:h-60 object-cover rounded-full border-4 border-cyan-400 shadow-2xl shadow-cyan-500/30 hover:scale-105 transition duration-500"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 animate-pulse">
          Hi, I'm
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            {" "}Sai Jyothika
          </span>
        </h1>

        <p className="text-slate-300 text-lg md:text-2xl max-w-2xl leading-relaxed mb-8">
          AI/ML Enthusiast • Frontend Developer • Passionate about building
          modern and intelligent applications.
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <a
            href="#projects"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 hover:scale-110 transition duration-300 font-semibold shadow-lg shadow-cyan-500/30"
          >
            View Projects
          </a>

          <a
            href="https://github.com/Jyo-19"
            className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10 text-center">About Me</h2>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-lg">
          <p className="text-slate-300 text-lg leading-relaxed text-center">
            I am a Computer Science Engineering student passionate about AI/ML,
            software development, and frontend technologies. I enjoy building
            real-world applications and participating in hackathons.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section className="py-24 px-6 bg-slate-900/50">
        <h2 className="text-4xl font-bold text-center mb-14">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:scale-110 hover:border-cyan-400 transition duration-300 backdrop-blur-xl hover:shadow-xl hover:shadow-cyan-500/20 animate-fade-in"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-14">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-4 hover:rotate-1 transition duration-500 backdrop-blur-xl hover:shadow-2xl hover:shadow-purple-500/20"
            >
              <div className="h-40 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-2xl font-bold mb-6">
                {project.title}
              </div>

              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>

              <p className="text-cyan-400 mb-4">{project.tech}</p>

              <p className="text-slate-300 leading-relaxed mb-6">
                {project.description}
              </p>

              <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition font-semibold">
                View Project
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-24 px-6 text-center bg-slate-900/50">
        <h2 className="text-4xl font-bold mb-8">Contact Me</h2>

        <p className="text-slate-300 text-lg mb-8">
          Let's connect for internships, collaborations, and AI/ML projects.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="mailto:saijyothikabuddharaju@gmail.com"
            className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition font-semibold"
          >
            Email
          </a>

          <a
            href="https://linkedin.com/in/sai-jyothika-buddaraju-7aba25292"
            className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Jyo-19"
            className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-slate-400 border-t border-white/10">
        © 2026 Sai Jyothika Buddharaju • Portfolio Website
      </footer>
    </div>
  );
}
