import { useEffect, useRef, useState } from 'react';
import assetsPreview from './assets/assetsverse-preview.png';
import crazystreamPreview from './assets/crazystream-preview.png';
import moviePreview from './assets/movie-world-preview.png';

/* ── Scroll-reveal hook ── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

const PROJECTS = [
  {
    num: '01', title: 'CrazyStream',
    desc: 'AI-enhanced streaming platform with real-time sync, comment system, reaction engine & admin notifications.',
    tags: ['Next.js', 'Socket.IO', 'OpenAI', 'MongoDB', 'NextAuth'],
    badge: 'Team Project', link: 'https://crazystream.vercel.app/',
    img: crazystreamPreview, color: '#06b6d4', glow: 'rgba(6,182,212,0.4)',
  },
  {
    num: '02', title: 'AssetsVerse',
    desc: 'Business Asset Management with HR & Employee roles, request tracking and full asset lifecycle management.',
    tags: ['React', 'Node.js', 'Firebase', 'Tailwind'],
    badge: null, link: 'https://assetsverse-client.web.app/',
    img: assetsPreview, color: '#8b5cf6', glow: 'rgba(139,92,246,0.4)',
  },
  {
    num: '03', title: 'Movie World',
    desc: 'Personalized movie exploration with favorites, watchlist, secure auth and real-time data updates.',
    tags: ['React', 'Firebase', 'Tailwind', 'Swiper', 'AOS'],
    badge: null, link: 'https://movie-world-client.web.app/',
    img: moviePreview, color: '#f472b6', glow: 'rgba(244,114,182,0.4)',
  },
];

const SKILLS = [
  { name: 'Next.js',       color: '#ffffff', glow: 'rgba(255,255,255,0.15)' },
  { name: 'React',         color: '#61dafb', glow: 'rgba(97,218,251,0.2)'  },
  { name: 'Node.js',       color: '#68d391', glow: 'rgba(104,211,145,0.2)' },
  { name: 'MongoDB',       color: '#4ade80', glow: 'rgba(74,222,128,0.2)'  },
  { name: 'Socket.IO',     color: '#f472b6', glow: 'rgba(244,114,182,0.2)' },
  { name: 'Framer Motion', color: '#a78bfa', glow: 'rgba(167,139,250,0.2)' },
  { name: 'Tailwind CSS',  color: '#38bdf8', glow: 'rgba(56,189,248,0.2)'  },
  { name: 'Firebase',      color: '#fb923c', glow: 'rgba(251,146,60,0.2)'  },
];

/* ── Reveal wrapper ── */
const Reveal = ({ children, delay = 0, className = '' }) => {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(40px)',
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
};

const Portfolio = () => {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 });
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    const onMouse = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('scroll', onScroll);
    window.addEventListener('mousemove', onMouse);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('mousemove', onMouse); };
  }, []);

  return (
    <div className="bg-[#0a0a0a] text-white font-sans antialiased overflow-x-hidden">

      {/* ── Cursor glow ── */}
      <div className="fixed pointer-events-none z-[999] transition-all duration-200" style={{
        width: 320, height: 320, borderRadius: '50%',
        background: `radial-gradient(circle, ${PROJECTS[activeSlide]?.glow ?? 'rgba(6,182,212,0.1)'} 0%, transparent 70%)`,
        left: cursorPos.x - 160, top: cursorPos.y - 160,
      }} />

      {/* ── NAVBAR ── */}
      <header className="fixed top-0 w-full z-50 transition-all duration-500"
        style={{
          background: scrollY > 60
            ? 'rgba(8,8,12,0.92)'
            : 'linear-gradient(180deg, rgba(8,8,12,0.85) 0%, transparent 100%)',
          backdropFilter: scrollY > 60 ? 'blur(20px)' : 'none',
          borderBottom: scrollY > 60 ? '1px solid rgba(6,182,212,0.12)' : 'none',
          boxShadow: scrollY > 60 ? '0 4px 40px rgba(6,182,212,0.06)' : 'none',
        }}>

        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: 'linear-gradient(90deg, transparent 0%, #06b6d4 30%, #8b5cf6 60%, #f472b6 80%, transparent 100%)' }} />

        <nav className="w-full px-8 md:px-16 h-20 flex items-center justify-between">

          {/* Logo */}
          <a href="#" className="relative group flex items-center gap-1">
            <span className="text-2xl font-black tracking-tight text-white group-hover:text-cyan-400 transition-colors duration-300">SA</span>
            <span className="text-2xl font-black" style={{ color: '#06b6d4' }}>.</span>
            {/* Logo glow on hover */}
            <div className="absolute -inset-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)' }} />
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {['About', 'Projects', 'Contact'].map(item => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`}
                  className="relative px-4 py-2 text-xs font-black tracking-[0.2em] uppercase text-white/50 hover:text-white transition-all duration-300 rounded-lg group block"
                  style={{}}>
                  {/* Hover bg pill */}
                  <span className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.15)' }} />
                  <span className="relative">{item}</span>
                  {/* Bottom glow line */}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-0 group-hover:w-4/5 transition-all duration-300 rounded-full"
                    style={{ background: 'linear-gradient(90deg, transparent, #06b6d4, transparent)' }} />
                </a>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {/* GitHub icon link */}
            <a href="https://github.com/Sadeed978" target="_blank" rel="noreferrer"
              className="group w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center hover:border-white/30 transition-all duration-300 hover:scale-110"
              style={{ background: 'rgba(255,255,255,0.04)' }}
              title="GitHub">
              <svg className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>

            {/* LinkedIn icon link */}
            <a href="https://www.linkedin.com/in/sadeed-ahmed-6934893a2/" target="_blank" rel="noreferrer"
              className="group w-9 h-9 rounded-lg border flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{ background: 'rgba(10,102,194,0.1)', borderColor: 'rgba(10,102,194,0.3)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#0a66c2'; e.currentTarget.style.boxShadow = '0 0 16px rgba(10,102,194,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(10,102,194,0.3)'; e.currentTarget.style.boxShadow = 'none'; }}
              title="LinkedIn">
              <svg className="w-4 h-4" style={{ color: '#0a66c2' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>

            {/* Resume button — gradient */}
            <a href="https://drive.google.com/file/d/1NjgHAGshEAMfB_zD6SpHbGQVaiinzb8F/view?usp=sharing"
              target="_blank" rel="noreferrer"
              className="relative group overflow-hidden flex items-center gap-2 text-xs font-black tracking-[0.15em] uppercase px-5 py-2.5 rounded-lg transition-all duration-300 hover:scale-105"
              style={{ background: 'linear-gradient(90deg, #06b6d4, #8b5cf6)' }}>
              {/* Hover shimmer */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(90deg, #8b5cf6, #f472b6)' }} />
              <span className="relative text-white">Resume</span>
              <svg className="relative w-3 h-3 text-white group-hover:translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Menu">
            <span className={`w-6 h-0.5 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2 bg-cyan-400' : 'bg-white'}`} />
            <span className={`w-6 h-0.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : 'bg-white'}`} />
            <span className={`w-6 h-0.5 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2 bg-cyan-400' : 'bg-white'}`} />
          </button>
        </nav>

        {/* Mobile menu */}
        <div className={`md:hidden transition-all duration-500 overflow-hidden ${menuOpen ? 'max-h-[500px]' : 'max-h-0'}`}
          style={{ background: 'rgba(8,8,12,0.97)', borderBottom: menuOpen ? '1px solid rgba(6,182,212,0.15)' : 'none' }}>
          <div className="px-6 py-5 flex flex-col gap-1">
            {['About', 'Projects', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}
                className="text-sm font-black tracking-widest uppercase text-white/60 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-white/10">
                {item}
              </a>
            ))}

            {/* Resume — gradient full width */}
            <a href="https://drive.google.com/uc?export=download&id=1NjgHAGshEAMfB_zD6SpHbGQVaiinzb8F"
              target="_blank" rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-black tracking-[0.15em] uppercase text-white"
              style={{ background: 'linear-gradient(90deg, #06b6d4, #8b5cf6, #f472b6)' }}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Resume
            </a>

            {/* GitHub + LinkedIn */}
            <div className="flex gap-3 mt-3 pt-4 border-t border-white/10">
              <a href="https://github.com/Sadeed978" target="_blank" rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-white/15 text-xs font-black tracking-widest uppercase text-white/60 hover:text-white hover:border-white/30 transition-all"
                style={{ background: 'rgba(255,255,255,0.04)' }}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/sadeed-ahmed-6934893a2/" target="_blank" rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-black tracking-widest uppercase transition-all"
                style={{ borderColor: 'rgba(10,102,194,0.5)', color: '#60a5fa', background: 'rgba(10,102,194,0.1)' }}>
                <svg className="w-4 h-4" style={{ color: '#0a66c2' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col justify-end pb-16 overflow-hidden">
        {/* Photo right side */}
        <div className="absolute inset-0 pointer-events-none" style={{ top: 80 }}>
          <div className="absolute right-0 top-0 bottom-0 w-full md:w-[62%]">
            <img src="https://i.ibb.co.com/Fb4kHPcz/474746738-582405964682989-4917035615307119052-n.jpg"
              alt="Sadeed Ahmad" className="w-full h-full object-cover"
              style={{ objectPosition: 'center 15%', filter: 'brightness(1.0) contrast(1.05) saturate(1.2)' }} />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/25 to-transparent" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(6,182,212,0.12) 0%,rgba(139,92,246,0.08) 50%,rgba(236,72,153,0.06) 100%)', mixBlendMode: 'screen' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/10 to-transparent" />
          </div>
        </div>

        {/* Name — left side */}
        <div className="absolute inset-0 flex flex-col justify-center pointer-events-none select-none z-10 pt-20 px-6 md:px-12">
          <h1 className="font-black leading-[0.88] tracking-tighter" style={{ fontSize: 'clamp(4.5rem, 11vw, 12rem)' }}>
            <span style={{
              display: 'block',
              transform: `translateY(${scrollY * 0.1}px)`,
              background: 'linear-gradient(90deg,#ffffff 0%,#a5f3fc 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>SADEED</span>
            <span style={{
              display: 'block',
              transform: `translateY(${scrollY * 0.18}px)`,
              background: 'linear-gradient(90deg,#06b6d4 0%,#8b5cf6 45%,#f472b6 80%,#fb923c 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 30px rgba(6,182,212,0.5))',
            }}>AHMAD</span>
          </h1>
        </div>

        {/* Bottom bar */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] uppercase text-white/40 mb-2">Full-Stack Developer</p>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_cyan]" />
                <span className="text-sm text-white/50 tracking-widest uppercase">Based in Dhaka, Bangladesh</span>
              </div>
            </div>
            <div className="flex gap-3">
              <a href="#contact" className="bg-white text-black text-xs font-black tracking-[0.15em] uppercase px-7 py-3.5 hover:bg-cyan-400 transition-colors duration-300">Let's Talk</a>
              <a href="#projects" className="border border-white/30 text-white text-xs font-black tracking-[0.15em] uppercase px-7 py-3.5 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300">My Work</a>
            </div>
            <div className="flex flex-wrap gap-2">
              {['MERN', 'Next.js', 'AI-Powered'].map(tag => (
                <span key={tag} className="text-[10px] font-bold tracking-widest uppercase border border-white/15 px-3 py-1.5 text-white/40">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll line */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <span className="text-[9px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-12 bg-white/40 animate-pulse" />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="border-y border-white/10 py-4 overflow-hidden" style={{ background: 'linear-gradient(90deg,#0a0a0a,#0f0f1a,#0a0a0a)' }}>
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {Array(4).fill(['React','Next.js','Node.js','MongoDB','Socket.IO','Tailwind CSS','Firebase','OpenAI','Framer Motion']).flat().map((s, i) => (
            <span key={i} className="text-xs font-bold tracking-[0.25em] uppercase flex items-center gap-12"
              style={{ color: i % 3 === 0 ? 'rgba(6,182,212,0.7)' : i % 3 === 1 ? 'rgba(167,139,250,0.7)' : 'rgba(236,72,153,0.7)' }}>
              {s} <span className="text-white/20">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="relative py-32 px-6 md:px-12 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none" style={{ background: 'radial-gradient(circle,rgba(6,182,212,0.1) 0%,transparent 70%)' }} />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle,rgba(139,92,246,0.1) 0%,transparent 70%)' }} />
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex items-center gap-4 mb-16">
              <div className="w-8 h-px bg-cyan-400" />
              <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-cyan-400">About Me</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-5xl md:text-7xl font-black leading-tight mb-20 max-w-5xl">
              I build things for the web that are{' '}
              <span style={{ background: 'linear-gradient(90deg,#06b6d4,#8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>fast, smart,</span>{' '}
              and <span style={{ background: 'linear-gradient(90deg,#f472b6,#fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>purposeful.</span>
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            <Reveal delay={150} className="md:col-span-2">
              <div className="relative rounded-2xl p-8 overflow-hidden border border-white/10 h-full"
                style={{ background: 'linear-gradient(135deg,rgba(6,182,212,0.08) 0%,rgba(139,92,246,0.05) 100%)' }}>
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-[60px]" style={{ background: 'rgba(6,182,212,0.15)' }} />
                <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-cyan-400/60 mb-4">— Who I Am</p>
                <p className="text-white/80 leading-relaxed text-base mb-4">
                  I'm a <span className="text-cyan-400 font-bold">Full-Stack Developer</span> specializing in the <span className="text-white font-bold">MERN stack</span> and <span className="text-white font-bold">Next.js</span>, with a focus on AI-enhanced web applications.
                </p>
                <p className="text-white/50 leading-relaxed text-sm">I care deeply about modular architecture, real-time experiences, and clean code that scales. Currently seeking Internship or Junior Developer roles.</p>
                <div className="absolute bottom-4 right-4 text-[80px] font-black leading-none select-none pointer-events-none"
                  style={{ color: 'transparent', WebkitTextStroke: '1px rgba(6,182,212,0.08)' }}>SA</div>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="relative rounded-2xl p-8 overflow-hidden border border-white/10 h-full"
                style={{ background: 'linear-gradient(135deg,rgba(139,92,246,0.1) 0%,rgba(236,72,153,0.06) 100%)' }}>
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[50px]" style={{ background: 'rgba(139,92,246,0.2)' }} />
                <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-violet-400/70 mb-6">— Education</p>
                <div className="space-y-6">
                  <div className="border-l-2 border-cyan-400/50 pl-4">
                    <p className="text-white font-black text-sm">BSc in CSE</p>
                    <p className="text-cyan-400/70 text-xs font-bold mt-0.5">Ongoing</p>
                    <p className="text-white/40 text-xs mt-1">BRAC University</p>
                  </div>
                  <div className="border-l-2 border-violet-400/50 pl-4">
                    <p className="text-white font-black text-sm">HSC & SSC</p>
                    <p className="text-white/40 text-xs mt-1">Dhaka Residential Model College</p>
                  </div>
                </div>
              </div>
            </Reveal>
            {[
              { num: '8+', label: 'Projects Shipped', color: '#06b6d4' },
              { num: 'MERN', label: 'Core Stack', color: '#8b5cf6' },
              { num: 'AI', label: 'Powered Apps', color: '#f472b6' },
            ].map((stat, i) => (
              <Reveal key={i} delay={250 + i * 60}>
                <div className="relative rounded-2xl p-6 overflow-hidden border border-white/10 flex flex-col justify-between group hover:scale-105 transition-transform duration-300 cursor-default"
                  style={{ background: `linear-gradient(135deg,${stat.color}12 0%,transparent 100%)` }}>
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ boxShadow: `inset 0 0 40px ${stat.color}25` }} />
                  <div className="text-4xl font-black mb-2" style={{ color: stat.color }}>{stat.num}</div>
                  <p className="text-white/40 text-xs font-bold tracking-widest uppercase">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="relative py-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full blur-[120px]"
            style={{ background: 'radial-gradient(ellipse,rgba(6,182,212,0.07) 0%,rgba(139,92,246,0.07) 50%,transparent 70%)' }} />
        </div>
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex items-center gap-4 mb-12">
              <div className="w-8 h-px bg-violet-400" />
              <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-violet-400">Tech Stack</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SKILLS.map((skill, i) => (
              <Reveal key={skill.name} delay={i * 60}>
                <div className="group relative rounded-xl p-5 border border-white/8 cursor-default overflow-hidden transition-all duration-300 hover:scale-105 hover:border-white/20"
                  style={{ background: `linear-gradient(135deg,${skill.glow} 0%,rgba(255,255,255,0.02) 100%)` }}>
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ boxShadow: `inset 0 0 30px ${skill.glow}` }} />
                  <p className="text-[9px] font-bold tracking-widest text-white/15 mb-3">0{i + 1}</p>
                  <p className="text-sm font-black tracking-wide" style={{ color: skill.color }}>{skill.name}</p>
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-b-xl"
                    style={{ background: skill.color }} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS — SWIPER COVERFLOW ── */}
      <section id="projects" className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full blur-[150px]"
            style={{ background: `radial-gradient(ellipse,${PROJECTS[activeSlide]?.glow ?? 'rgba(6,182,212,0.12)'} 0%,transparent 70%)`, transition: 'background 0.6s ease' }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex items-end justify-between mb-16">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-px" style={{ background: 'linear-gradient(90deg,#06b6d4,#8b5cf6)' }} />
                  <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-cyan-400">Selected Work</p>
                </div>
                <h2 className="text-4xl md:text-6xl font-black">Featured Projects</h2>
              </div>
              <span className="text-white/20 text-sm font-bold tracking-widest hidden md:block">03 BEST</span>
            </div>
          </Reveal>
        </div>

        {/* Hover-to-center project cards */}
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          <div
            className="flex gap-5 items-stretch"
            style={{ perspective: '1200px' }}
            onMouseLeave={() => setActiveSlide(-1)}
          >
            {PROJECTS.map((p, i) => {
              const isActive = activeSlide === i;
              const isIdle   = activeSlide === -1;
              // when another card is hovered, push this one away
              const isPushed = activeSlide !== -1 && !isActive;

              return (
                <div
                  key={i}
                  onMouseEnter={() => setActiveSlide(i)}
                  className="relative rounded-3xl overflow-hidden border cursor-pointer"
                  style={{
                    flex: isActive ? '2.2' : '1',
                    minWidth: 0,
                    transition: 'flex 0.55s cubic-bezier(0.4,0,0.2,1), transform 0.55s cubic-bezier(0.4,0,0.2,1), box-shadow 0.55s ease, border-color 0.4s ease, opacity 0.4s ease',
                    transform: isActive
                      ? 'scale(1.03) translateZ(40px)'
                      : isPushed
                        ? i < activeSlide ? 'translateX(-18px) rotateY(8deg) scale(0.96)' : 'translateX(18px) rotateY(-8deg) scale(0.96)'
                        : 'scale(1) translateZ(0)',
                    transformStyle: 'preserve-3d',
                    boxShadow: isActive ? `0 0 80px ${p.glow}, 0 30px 60px rgba(0,0,0,0.5)` : '0 8px 32px rgba(0,0,0,0.3)',
                    borderColor: isActive ? `${p.color}60` : 'rgba(255,255,255,0.08)',
                    opacity: isPushed ? 0.72 : 1,
                    background: 'linear-gradient(160deg,rgba(255,255,255,0.05) 0%,rgba(255,255,255,0.02) 100%)',
                  }}
                >
                  {/* Inner glow */}
                  <div className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-500"
                    style={{ opacity: isActive ? 1 : 0, boxShadow: `inset 0 0 50px ${p.color}12` }} />

                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ height: isActive ? '260px' : '200px', transition: 'height 0.55s cubic-bezier(0.4,0,0.2,1)' }}>
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover"
                      style={{
                        filter: isActive ? 'brightness(0.85) saturate(1.2)' : 'brightness(0.55) saturate(0.8)',
                        transform: isActive ? 'scale(1.08)' : 'scale(1)',
                        transition: 'filter 0.55s ease, transform 0.55s ease',
                      }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent" />
                    {/* Color sweep */}
                    <div className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
                      style={{ opacity: isActive ? 1 : 0, background: `linear-gradient(to bottom, ${p.color}20, transparent)` }} />
                    {/* Badges */}
                    <div className="absolute top-4 left-4 text-xs font-black tracking-widest px-3 py-1 rounded-full"
                      style={{ background: `${p.color}25`, color: p.color, border: `1px solid ${p.color}50` }}>{p.num}</div>
                    {p.badge && (
                      <div className="absolute top-4 right-4 text-[9px] font-black tracking-widest uppercase px-3 py-1 rounded-full"
                        style={{ background: `${p.color}25`, color: p.color, border: `1px solid ${p.color}50` }}>{p.badge}</div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="w-8 h-0.5 mb-4 rounded-full transition-all duration-500"
                      style={{ background: p.color, width: isActive ? '2rem' : '1.5rem' }} />
                    <h3 className="font-black mb-2 transition-all duration-300"
                      style={{ fontSize: isActive ? '1.5rem' : '1.1rem', color: isActive ? p.color : 'white' }}>
                      {p.title}
                    </h3>

                    {/* Description — only visible when active */}
                    <div style={{ maxHeight: isActive ? '120px' : '0', opacity: isActive ? 1 : 0, overflow: 'hidden', transition: 'max-height 0.5s ease, opacity 0.4s ease' }}>
                      <p className="text-white/60 text-sm leading-relaxed mb-4">{p.desc}</p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4" style={{ opacity: isActive ? 1 : 0.4, transition: 'opacity 0.4s ease' }}>
                      {p.tags.slice(0, isActive ? p.tags.length : 2).map(t => (
                        <span key={t} className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full border"
                          style={{ borderColor: `${p.color}35`, color: `${p.color}cc`, background: `${p.color}12` }}>{t}</span>
                      ))}
                    </div>

                    {/* Link — only when active */}
                    <div style={{ maxHeight: isActive ? '40px' : '0', opacity: isActive ? 1 : 0, overflow: 'hidden', transition: 'max-height 0.4s ease, opacity 0.3s ease' }}>
                      <a href={p.link} target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase"
                        style={{ color: p.color }}
                        onClick={e => e.stopPropagation()}>
                        Live Demo
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* GitHub CTA */}
        <div className="mt-4 text-center px-6">
          <Reveal>
            <a href="https://github.com/Sadeed978" target="_blank" rel="noreferrer"
              className="group relative inline-flex items-center gap-3 text-xs font-black tracking-[0.2em] uppercase overflow-hidden px-8 py-4 rounded-full border border-white/15 hover:border-white/40 transition-all duration-300 hover:scale-105"
              style={{ background: 'linear-gradient(135deg,rgba(255,255,255,0.06) 0%,rgba(255,255,255,0.02) 100%)' }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
                style={{ background: 'rgba(255,255,255,0.04)', boxShadow: 'inset 0 0 30px rgba(255,255,255,0.06)' }} />
              <svg className="relative w-4 h-4 text-white/60 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              <span className="relative text-white/60 group-hover:text-white transition-colors">View All 8 Projects on GitHub</span>
              <svg className="relative w-3.5 h-3.5 text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          </Reveal>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-[140px]"
            style={{ background: 'radial-gradient(ellipse,rgba(6,182,212,0.22) 0%,rgba(139,92,246,0.18) 40%,transparent 70%)' }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px]" style={{ background: 'rgba(236,72,153,0.13)' }} />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-[100px]" style={{ background: 'rgba(251,146,60,0.1)' }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 md:px-12">
          <Reveal>
            <div className="flex items-center gap-4 mb-12">
              <div className="w-8 h-px" style={{ background: 'linear-gradient(90deg,#06b6d4,#8b5cf6)' }} />
              <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-cyan-400">Get In Touch</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-black leading-none mb-16 tracking-tighter" style={{ fontSize: 'clamp(3.5rem,10vw,9rem)' }}>
              <span style={{ display: 'block', background: 'linear-gradient(90deg,#ffffff 0%,#e0f7ff 30%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Let's</span>
              <span style={{ display: 'block', WebkitTextStroke: '2px rgba(6,182,212,0.45)', color: 'transparent' }}>Work</span>
              <span style={{ display: 'block', background: 'linear-gradient(90deg,#06b6d4 0%,#8b5cf6 50%,#f472b6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Together.</span>
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {[
              { label: 'Email', value: 'ahmad.sadeed978@gmail.com', color: '#06b6d4', href: 'mailto:ahmad.sadeed978@gmail.com', icon: '✉' },
              { label: 'Location', value: 'Dhaka, Bangladesh', color: '#8b5cf6', href: null, icon: '📍' },
              { label: 'Status', value: 'Open to opportunities', color: '#4ade80', href: null, icon: '●', pulse: true },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 80}>
                {item.href ? (
                  <a href={item.href} className="group relative rounded-2xl p-6 overflow-hidden border border-white/10 hover:border-white/25 transition-all duration-300 hover:scale-[1.02] block"
                    style={{ background: `linear-gradient(135deg,${item.color}10 0%,${item.color}03 100%)` }}>
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `${item.color}35` }} />
                    <p className="text-[9px] font-bold tracking-[0.3em] uppercase mb-3" style={{ color: `${item.color}aa` }}>{item.label}</p>
                    <p className="text-sm font-bold text-white/70 group-hover:text-white transition-colors break-all">{item.value}</p>
                  </a>
                ) : (
                  <div className="relative rounded-2xl p-6 overflow-hidden border border-white/10"
                    style={{ background: `linear-gradient(135deg,${item.color}10 0%,${item.color}03 100%)` }}>
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-[40px]" style={{ background: `${item.color}20` }} />
                    <p className="text-[9px] font-bold tracking-[0.3em] uppercase mb-3" style={{ color: `${item.color}aa` }}>{item.label}</p>
                    <div className="flex items-center gap-2">
                      {item.pulse && <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: item.color }} />}
                      <p className="text-sm font-bold" style={{ color: item.color }}>{item.value}</p>
                    </div>
                  </div>
                )}
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <a href="mailto:ahmad.sadeed978@gmail.com"
                className="relative group inline-flex items-center gap-3 px-10 py-5 rounded-full font-black text-sm tracking-widest uppercase overflow-hidden"
                style={{ background: 'linear-gradient(90deg,#06b6d4,#8b5cf6,#f472b6)' }}>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(90deg,#f472b6,#8b5cf6,#06b6d4)' }} />
                <span className="relative text-white">Get In Touch</span>
                <svg className="relative w-4 h-4 text-white group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
              <div className="flex gap-4">
                {/* GitHub */}
                <a href="https://github.com/Sadeed978" target="_blank" rel="noreferrer"
                  className="group relative flex items-center gap-3 px-6 py-3.5 rounded-xl overflow-hidden border border-white/15 hover:border-white/40 transition-all duration-300 hover:scale-105"
                  style={{ background: 'linear-gradient(135deg,rgba(255,255,255,0.07) 0%,rgba(255,255,255,0.03) 100%)' }}>
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                    style={{ boxShadow: 'inset 0 0 30px rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)' }} />
                  {/* GitHub icon */}
                  <svg className="relative w-5 h-5 text-white/70 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  <span className="relative text-xs font-black tracking-[0.15em] uppercase text-white/70 group-hover:text-white transition-colors">GitHub</span>
                  <svg className="relative w-3 h-3 text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a href="https://www.linkedin.com/in/sadeed-ahmed-6934893a2/" target="_blank" rel="noreferrer"
                  className="group relative flex items-center gap-3 px-6 py-3.5 rounded-xl overflow-hidden border transition-all duration-300 hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg,rgba(10,102,194,0.25) 0%,rgba(10,102,194,0.1) 100%)',
                    borderColor: 'rgba(10,102,194,0.4)',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(10,102,194,0.9)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(10,102,194,0.4)'}>
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                    style={{ boxShadow: 'inset 0 0 30px rgba(10,102,194,0.2)', background: 'rgba(10,102,194,0.08)' }} />
                  {/* LinkedIn icon */}
                  <svg className="relative w-5 h-5 transition-colors" style={{ color: '#0a66c2' }} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  <span className="relative text-xs font-black tracking-[0.15em] uppercase transition-colors" style={{ color: '#60a5fa' }}>LinkedIn</span>
                  <svg className="relative w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" style={{ color: '#0a66c2' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative border-t border-white/5 py-8 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(90deg,rgba(6,182,212,0.03) 0%,transparent 50%,rgba(139,92,246,0.03) 100%)' }} />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase"
            style={{ background: 'linear-gradient(90deg,#06b6d4,#8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            © {new Date().getFullYear()} Sadeed Ahmad
          </p>
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/20">Built with React & Tailwind</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
