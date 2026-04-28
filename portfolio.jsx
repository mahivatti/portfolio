import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const roles = ["Developer"];

export default function Portfolio() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const current = roles[index % roles.length];
    let timeout: any;

    if (!deleting) {
      timeout = setTimeout(() => {
        setText(current.substring(0, text.length + 1));
        if (text === current) setDeleting(true);
      }, 100);
    } else {
      timeout = setTimeout(() => {
        setText(current.substring(0, text.length - 1));
        if (text === "") {
          setDeleting(false);
          setIndex((prev) => prev + 1);
        }
      }, 50);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index]);

  const projects = [
    {
      title: "Knight Bite – Food Ordering Web App",
      category: "Web",
      description:
        "Responsive late-night food ordering platform with clean UI, structured navigation, and interactive design.",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="bg-[#050508] text-white font-sans scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/5 border-b border-white/10 px-6 py-3 flex justify-between items-center">
        <div className="flex gap-6 text-sm">
          {["about", "skills", "projects", "education", "certifications", "contact"].map((item) => (
            <a key={item} href={`#${item}`} className="hover:text-purple-400 transition">
              {item}
            </a>
          ))}
        </div>

        <a
          href="[Google Drive Resume Link]"
          target="_blank"
          className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-xl hover:scale-105 transition shadow-lg"
        >
          Download Resume
        </a>
      </nav>

      {/* Hero */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-4">
        <motion.img
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          src="https://www.image2url.com/r2/default/images/1777395564002-e8b57e6c-c6e9-4f6d-9349-4dd53073e305.png"
          className="w-36 h-36 rounded-full border-4 border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.7)] mb-6"
        />

        <h1 className="text-5xl font-bold">Mahesh Vatti</h1>
        <p className="text-gray-400 mt-2">Software Engineer | Java • SQL • Web</p>
        <p className="mt-4 text-purple-400 text-xl">{text}|</p>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}>
          <h2 className="text-3xl font-bold mb-6">About</h2>
          <p className="text-gray-300 leading-relaxed">
            Aspiring Software Engineer with strong foundation in Java, SQL, HTML, CSS and JavaScript. Focused on backend systems and efficient solutions.
          </p>
        </motion.div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {["HTML", "CSS", "JavaScript", "Java (Spring Boot)", "SQL", "VS Code"].map((skill) => (
            <div key={skill} className="bg-white/5 border border-white/10 backdrop-blur-lg p-6 rounded-2xl text-center hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition">
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Projects</h2>

        <div className="flex justify-center gap-4 mb-8">
          {["All", "Web"].map((cat) => (
            <button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-2 rounded-full border ${filter === cat ? "bg-purple-500" : "bg-white/5 border-white/10"}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredProjects.map((p) => (
            <motion.div key={p.title} whileHover={{ scale: 1.05 }} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-lg">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="text-gray-400 mt-2">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Education</h2>
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="bg-white/5 p-4 rounded-xl">B.E Computer Science - ACS College of Engineering (2026)</div>
          <div className="bg-white/5 p-4 rounded-xl">Pre-University - Sri Vidyaniketan PU College (2022)</div>
          <div className="bg-white/5 p-4 rounded-xl">SSLC - Morarji Desai Residential School (2020)</div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Certifications</h2>
        <div className="bg-white/5 p-6 rounded-xl max-w-xl mx-auto">
          Java Certificate - Udemy (April 2026)
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Let's work together!</h2>
        <p className="text-gray-400 mb-6">Open for opportunities</p>
        <a href="#contact" className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-xl hover:scale-105 transition">
          Contact Me
        </a>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <form className="max-w-md mx-auto space-y-4">
          <input placeholder="Name" className="w-full p-3 rounded bg-white/5 border border-white/10" />
          <input placeholder="Email" className="w-full p-3 rounded bg-white/5 border border-white/10" />
          <textarea placeholder="Message" className="w-full p-3 rounded bg-white/5 border border-white/10" />
          <button className="bg-purple-500 px-6 py-2 rounded-xl hover:scale-105 transition">Send</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 border-t border-white/10">
        © 2026 Mahesh Vatti
      </footer>
    </div>
  );
}
