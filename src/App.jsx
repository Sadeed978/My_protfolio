// Suggested Component Architecture
import React from 'react';

const Portfolio = () => {
  return (
    <div className="bg-slate-900 text-slate-100 font-sans antialiased">
      {/* 1. HERO SECTION */}
      <section className="min-h-screen flex flex-col justify-center items-center px-6 text-center">
        <div className="w-32 h-32 rounded-full border-4 border-cyan-400 overflow-hidden mb-6 shadow-xl shadow-cyan-500/20">
          <img src="/path-to-your-photo.jpg" alt="Sadeed Ahmad" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Hi, I'm <span className="text-cyan-400">Sadeed Ahmad</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mb-8">
          Junior Full-Stack MERN Developer building scalable, real-world applications from Dhaka, Bangladesh.
        </p>
        <div className="flex gap-4">
          <a href="#projects" className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 px-8 py-3 rounded-lg font-bold transition">View Projects</a>
          <a href="#contact" className="border border-cyan-500 text-cyan-500 hover:bg-cyan-500/10 px-8 py-3 rounded-lg font-bold transition">Contact Me</a>
        </div>
      </section>

      {/* 2. ABOUT & EDUCATION */}
      <section id="about" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 border-l-4 border-cyan-400 pl-4">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4 text-slate-400 leading-relaxed">
            <p>I specialize in the MERN stack, crafting seamless client-server architectures with React, Node.js, and MongoDB.</p>
            <p>Currently pursuing my BSc in CSE at <strong>BRAC University</strong>, I focus on writing clean, maintainable code and implementing robust security features like Firebase Authentication and Role-Based Access Control.</p>
          </div>
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <h3 className="text-cyan-400 font-bold mb-4 uppercase tracking-widest text-sm">Education</h3>
            <ul className="space-y-4">
              <li>
                <p className="font-bold">BSc in CSE (Ongoing)</p>
                <p className="text-sm text-slate-500">BRAC University</p>
              </li>
              <li>
                <p className="font-bold">HSC & SSC</p>
                <p className="text-sm text-slate-500">Dhaka Residential Model College</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. SKILLS GRID */}
      <section className="py-20 bg-slate-800/30 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Technical Arsenal</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Firebase', 'JavaScript (ES6+)', 'REST APIs'].map(skill => (
              <div key={skill} className="p-4 bg-slate-900 border border-slate-700 rounded-lg text-center hover:border-cyan-400 transition cursor-default">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROJECTS */}
      <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Project 1: AssetsVerse */}
          <div className="group bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-400/50 transition">
            <div className="h-48 bg-slate-700 overflow-hidden">
               {/* Insert screenshot here */}
               <div className="flex items-center justify-center h-full text-slate-500 italic">[AssetsVerse Preview]</div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2">AssetsVerse</h3>
              <p className="text-slate-400 text-sm mb-4">Business Asset Management with HR & Employee roles. Features include request tracking and asset lifecycle management.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['React', 'Firebase', 'Tailwind'].map(t => <span className="text-[10px] bg-slate-900 px-2 py-1 rounded border border-slate-600">{t}</span>)}
              </div>
              <a href="https://assetsverse-client.web.app/" target="_blank" className="text-cyan-400 font-bold hover:underline">Live Demo →</a>
            </div>
          </div>
          
          {/* Project 2: Movie World */}
          <div className="group bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-400/50 transition">
            <div className="h-48 bg-slate-700 overflow-hidden">
               <div className="flex items-center justify-center h-full text-slate-500 italic">[Movie World Preview]</div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2">Movie World</h3>
              <p className="text-slate-400 text-sm mb-4">A personalized movie discovery engine. Secure watchlist management using Firebase Auth and sleek AOS animations.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['React', 'Swiper', 'AOS', 'Firebase'].map(t => <span className="text-[10px] bg-slate-900 px-2 py-1 rounded border border-slate-600">{t}</span>)}
              </div>
              <a href="https://movie-world-client.web.app/" target="_blank" className="text-cyan-400 font-bold hover:underline">Live Demo →</a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONTACT */}
      <footer id="contact" className="py-20 bg-slate-950 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
          <p className="text-slate-400 mb-8">Currently open to Internships and Junior Developer roles.</p>
          <div className="grid md:grid-cols-2 gap-4 text-left mb-12">
             <div className="bg-slate-900 p-4 rounded-lg">
                <p className="text-xs text-cyan-400 uppercase font-bold">Email</p>
                <p>ahmad.sadeed978@gmail.com</p>
             </div>
             <div className="bg-slate-900 p-4 rounded-lg">
                <p className="text-xs text-cyan-400 uppercase font-bold">Location</p>
                <p>Dhaka, Bangladesh</p>
             </div>
          </div>
          <div className="flex justify-center gap-6">
            <a href="https://github.com/Sadeed978" className="hover:text-cyan-400 transition">GitHub</a>
            <a href="https://www.linkedin.com/in/sadeed-ahmed-6934893a2/" className="hover:text-cyan-400 transition">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;