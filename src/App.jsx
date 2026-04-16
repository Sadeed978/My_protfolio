import React from 'react';
import assetsPreview from './assets/assetsverse-preview.png';
import crazystreamPreview from './assets/crazystream-preview.png';
import moviePreview from './assets/movie-world-preview.png';

const Portfolio = () => {
  return (
    <div className="bg-slate-900 text-slate-100 font-sans antialiased scroll-smooth">

      {/* 1. HEADER / NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold text-cyan-400 tracking-tighter">
            SADEED AHMAD
          </div>
          <ul className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <li><a href="#" className="hover:text-cyan-400 transition">Home</a></li>
            <li><a href="#about" className="hover:text-cyan-400 transition">About</a></li>
            <li><a href="#projects" className="hover:text-cyan-400 transition">Projects</a></li>
            <li><a href="#contact" className="hover:text-cyan-400 transition">Contact</a></li>
          </ul>
          <a
            href="https://github.com/Sadeed978"
            target="_blank"
            rel="noreferrer"
            className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/50 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-cyan-500 hover:text-slate-900 transition"
          >
            GitHub
          </a>
        </nav>
      </header>

      {/* 2. HERO SECTION */}
      <section className="min-h-screen flex items-center px-6 pt-20 md:pt-0">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE: CONTENT */}
          <div className="text-left order-2 md:order-1">
            <h2 className="text-cyan-400 font-medium text-xl mb-4">Hello, I'm</h2>
            <h1 className="text-5xl md:text-8xl font-bold mb-6 leading-tight">
              Sadeed Ahmad
            </h1>
            <p className="text-2xl md:text-3xl text-slate-300 font-light mb-6">
              <span className="text-cyan-400 font-semibold">Full-Stack MERN & Next.js Developer</span>
            </p>

            <div className="space-y-3 mb-10 text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_8px_cyan]"></span>
                <p>Specializing in AI-powered Web Solutions</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_8px_cyan]"></span>
                <p>Based in Dhaka, Bangladesh</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 px-10 py-4 rounded-full font-bold transition-all shadow-lg shadow-cyan-500/20"
              >
                Let's Talk
              </a>
              <a
                href="https://drive.google.com/file/d/1NjgHAGshEAMfB_zD6SpHbGQVaiinzb8F/view?usp=sharing"
                target="_blank"
                className="text-slate-100 hover:text-cyan-400 font-semibold flex items-center gap-2 transition-colors border-b border-transparent hover:border-cyan-400"
              >
                Download Resume
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: IMAGE WITH GLOW */}
          <div className="relative flex justify-center items-center order-1 md:order-2">
            <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-cyan-500/10 rounded-full blur-[100px] -z-10"></div>
            <div className="relative w-64 h-64 md:w-[450px] md:h-[550px] overflow-hidden rounded-3xl border-b-8 border-cyan-500/30 shadow-2xl">
              <img
                src="https://i.ibb.co.com/Fb4kHPcz/474746738-582405964682989-4917035615307119052-n.jpg"
                alt="Sadeed Ahmad"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT & EDUCATION */}
      <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 border-l-4 border-cyan-400 pl-4">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4 text-slate-400 leading-relaxed">
            <p>I am a Full-Stack Developer with a passion for building interactive, AI-enhanced web applications. I specialize in the <strong>MERN stack</strong> and <strong>Next.js</strong>, focusing on modular architecture and real-time user experiences.</p>
            <p>Currently pursuing my BSc in CSE at <strong>BRAC University</strong>, I have experience working in collaborative team environments, managing complex state, and building secure, role-based systems.</p>
          </div>
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <h3 className="text-cyan-400 font-bold mb-4 uppercase tracking-widest text-sm">Education</h3>
            <ul className="space-y-4">
              <li>
                <p className="font-bold text-slate-100">BSc in CSE (Ongoing)</p>
                <p className="text-sm text-slate-500">BRAC University</p>
              </li>
              <li>
                <p className="font-bold text-slate-100">HSC & SSC</p>
                <p className="text-sm text-slate-500">Dhaka Residential Model College</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. SKILLS GRID */}
      <section className="py-20 bg-slate-800/30 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Technical Arsenal</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Next.js', 'React', 'Node.js', 'MongoDB', 'Socket.IO', 'Framer Motion', 'Tailwind CSS', 'Firebase'].map(skill => (
              <div key={skill} className="p-4 bg-slate-900 border border-slate-700 rounded-lg text-center hover:border-cyan-400 transition cursor-default group">
                <span className="group-hover:text-cyan-400 transition">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECTS */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Featured Projects</h2>
        <div className="grid lg:grid-cols-3 gap-8">

          {/* NEW Project 1: CrazyStream */}
          <div className="group bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-400/50 transition flex flex-col">
            <div className="h-64 bg-slate-950 overflow-hidden relative">
              {/* Add your CrazyStream screenshot here */}
              <div className="absolute inset-0 flex items-center justify-center text-cyan-400/20 font-bold text-4xl">CRAZYSTREAM</div>
              <img src={crazystreamPreview} alt="CrazyStream Preview" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition duration-500" />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-bold">CrazyStream</h3>
                <span className="text-[10px] bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 px-2 py-1 rounded">TEAM PROJECT</span>
              </div>
              <p className="text-slate-400 text-sm mb-4">AI-enhanced streaming platform with real-time sync. I authored the full-stack comment system, reaction engine, and admin notification features.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Next.js', 'Socket.IO', 'OpenAI', 'MongoDB', 'NextAuth'].map(t => (
                  <span key={t} className="text-[10px] bg-slate-900 px-2 py-1 rounded border border-slate-600">{t}</span>
                ))}
              </div>
              <div className="mt-auto">
                <a href="https://crazystream.vercel.app/" target="_blank" rel="noreferrer" className="text-cyan-400 font-bold hover:underline">Live Demo →</a>
              </div>
            </div>
          </div>

          {/* Project 2: AssetsVerse */}
          <div className="group bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-400/50 transition flex flex-col">
            <div className="h-64 bg-slate-950 overflow-hidden relative">
              <img src={assetsPreview} alt="AssetsVerse Preview" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition" />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <h3 className="text-2xl font-bold mb-2">AssetsVerse</h3>
              <p className="text-slate-400 text-sm mb-4">Business Asset Management with HR & Employee roles. Features include request tracking and asset lifecycle management.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['React', 'Node.js', 'Firebase', 'Tailwind'].map(t => (
                  <span key={t} className="text-[10px] bg-slate-900 px-2 py-1 rounded border border-slate-600">{t}</span>
                ))}
              </div>
              <div className="mt-auto">
                <a href="https://assetsverse-client.web.app/" target="_blank" rel="noreferrer" className="text-cyan-400 font-bold hover:underline">Live Demo →</a>
              </div>
            </div>
          </div>
          <div className="group bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-400/50 transition flex flex-col">
            <div className="h-64 bg-slate-950 overflow-hidden relative">
              <img
                src={moviePreview}
                alt="Movie World Preview"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition"
              />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <h3 className="text-2xl font-bold mb-2">Movie World</h3>
              <p className="text-slate-400 text-sm mb-4">
                A personalized movie exploration platform where users can discover, add favorites, and manage a private watchlist. Features secure authentication and real-time data updates.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['React', 'Firebase', 'Tailwind', 'Swiper', 'AOS'].map(t => (
                  <span key={t} className="text-[10px] bg-slate-900 px-2 py-1 rounded border border-slate-600">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-auto">
                <a
                  href="https://movie-world-client.web.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-400 font-bold hover:underline"
                >
                  Live Demo →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <section id="contact" className="py-24 bg-slate-950 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
          <p className="text-slate-400 mb-12">I am currently seeking Internship or Junior Developer roles. If you have a project or a position that fits my skills, I'd love to hear from you!</p>

          <div className="grid md:grid-cols-2 gap-4 text-left mb-12">
            <a
              href="mailto:ahmad.sadeed978@gmail.com"
              className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-cyan-400/50 transition group"
            >
              <p className="text-xs text-cyan-400 uppercase font-bold mb-1">Email Me</p>
              <p className="text-slate-200 group-hover:text-white transition">ahmad.sadeed978@gmail.com</p>
            </a>
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
              <p className="text-xs text-cyan-400 uppercase font-bold mb-1">Location</p>
              <p className="text-slate-200">Dhaka, Bangladesh</p>
            </div>
          </div>

          <div className="flex justify-center gap-8">
            <a href="https://github.com/Sadeed978" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 font-bold transition">GitHub</a>
            <a href="https://www.linkedin.com/in/sadeed-ahmed-6934893a2/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 font-bold transition">LinkedIn</a>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="py-12 border-t border-slate-800 bg-slate-950 text-center text-slate-500 text-sm">
        <div className="max-w-6xl mx-auto px-6">
          <p className="mb-2">© {new Date().getFullYear()} Sadeed Ahmad. Built with Next.js & Tailwind.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;