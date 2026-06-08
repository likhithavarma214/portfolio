import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Scene3D from './components/Scene3D';
import CartoonAvatar from './components/CartoonAvatar';

const experience = [
  {
    role: 'Forward Deployment Engineer Trainee',
    company: 'AccuKnox',
    period: 'Jan 2026 – May 2026',
    location: 'Remote',
    points: [
      'Supported enterprise POC evaluations and automation-driven workflows for a Zero Trust CNAPP platform.',
      'Validated platform capabilities across CSPM, CWPP, ASPM, and runtime security modules.',
      'Conducted feature-level analysis and testing across SBOM management, SCA, and vulnerability management.',
      'Improved product reliability and customer onboarding through technical validation and documentation.',
    ],
    color: 'from-purple-500 to-pink-500',
    icon: '🛡️',
  },
  {
    role: 'Risk Consulting Specialist – Cybersecurity',
    company: 'PwC',
    period: 'Sep 2025 – Dec 2025',
    location: 'Hyderabad, India',
    points: [
      'Performed deep log analysis of cyberattacks, improving threat detection accuracy by 35%.',
      'Reduced false positives by 20% through structured analysis and quality-focused troubleshooting.',
      'Enhanced monitoring rules via Blue Team collaboration, strengthening security posture by 40%.',
      'Demonstrated strong analytical and data interpretation skills in fast-paced environments.',
    ],
    color: 'from-indigo-500 to-purple-500',
    icon: '🔒',
  },
];

const projects = [
  {
    title: 'AI Engineering Review Assistant',
    subtitle: 'LLM + Multi-Agent AI',
    period: 'Apr 2026 – May 2026',
    description:
      'Built a multi-agent AI platform that analyzes GitHub repositories and generates architecture, security, and cloud-readiness reviews using Llama 3.',
    stack: ['React', 'FastAPI', 'Llama 3', 'LLM', 'Multi-Agent'],
    accent: 'from-pink-500 to-purple-600',
    icon: '🤖',
  },
  {
    title: 'E-Commerce Analytics Platform',
    subtitle: 'Serverless Cloud',
    period: 'May 2025',
    description:
      'Designed the end-to-end user journey for a cloud analytics dashboard, improving data-driven decision accuracy by 25% and reducing analytics response time by 35%.',
    stack: ['Azure Functions', 'Cloud', 'Analytics', 'UX'],
    accent: 'from-amber-500 to-pink-500',
    icon: '📊',
  },
  {
    title: 'Real-Time Chat Application',
    subtitle: 'WebSocket & Node.js',
    period: 'Dec 2024',
    description:
      'Led development of a real-time chat product supporting concurrent users with 92% seamless message delivery. Improved message latency by 18% through iterative backend optimization.',
    stack: ['React', 'Node.js', 'Express', 'WebSocket', 'MongoDB'],
    accent: 'from-indigo-500 to-blue-500',
    icon: '💬',
  },
];

const skills = {
  Engineering: ['Software Testing', 'REST APIs', 'SDLC', 'Scalable Architecture', 'Cloud Deployment', 'CI/CD', 'Test Case Design', 'Validation Workflows'],
  Technical: ['Python', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'HTML/CSS', 'WebSocket'],
  'Data & Tools': ['MySQL', 'MongoDB', 'GitHub', 'Azure Functions', 'VirtualBox'],
  'Soft Skills': ['Cross-functional Collaboration', 'Analytical Thinking', 'Problem-Solving', 'Communication', 'Empathy'],
};

const certifications = [
  { name: 'Fundamentals of AI & ML', org: 'AWS', icon: '☁️' },
  { name: 'TCS iON Career Edge – Young Professional', org: 'TCS iON', icon: '🎓' },
  { name: 'Python Essentials 1', org: 'Cisco Networking Academy', icon: '🐍' },
];

const awards = [
  { title: 'Naukri Young Turks Competition', detail: '97.22% score — Top analytical aptitude performance', icon: '🏆' },
  { title: 'Poster Presentation — National Science Day', detail: 'Winner — Showcasing research communication skills', icon: '🎨' },
  { title: 'Miss Cursors', detail: 'Exemplary leadership at college fest 2024', icon: '👑' },
];

const courses = [
  'Prompt Engineering for Everyone — IBM Skills Network',
  'Web Development Fundamentals — IBM Skills Build',
  'Hands-on ReactJS — Udemy',
  'Software Testing — NPTEL, IIT Madras',
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const handle = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(1000px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(-6px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <div ref={ref} onMouseMove={handle} onMouseLeave={reset} className={`tilt-card ${className}`}>
      {children}
    </div>
  );
}

function Typewriter({ words }: { words: string[] }) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState('');
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = words[idx % words.length];
    const speed = del ? 60 : 110;
    const t = setTimeout(() => {
      if (!del) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDel(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setDel(false);
          setIdx(idx + 1);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, idx, words]);

  return <span className="cursor-blink">{text}</span>;
}

export default function App() {
  useReveal();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.4], [0, -120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Scene3D />
      <div className="noise" />

      {/* Custom cursor */}
      <div
        className="fixed pointer-events-none z-[100] hidden md:block"
        style={{
          left: cursor.x,
          top: cursor.y,
          transform: 'translate(-50%, -50%)',
          opacity: cursor.visible ? 1 : 0,
          transition: 'opacity 0.3s',
        }}
      >
        <div className="w-8 h-8 rounded-full border-2 border-pink-400/60 backdrop-blur-sm" style={{
          boxShadow: '0 0 20px rgba(236,72,153,0.5)',
          mixBlendMode: 'difference',
        }} />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-black/30 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-amber-400 flex items-center justify-center font-bold text-lg shadow-lg shadow-pink-500/50">
              L
            </div>
            <span className="hidden sm:inline font-semibold tracking-tight">Likhitha.dev</span>
          </motion.div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link text-gray-300 hover:text-pink-400">
                {item}
              </a>
            ))}
          </div>
          <a
            href="mailto:likhithavarmachinta@gmail.com"
            className="shimmer-btn px-5 py-2 rounded-full text-sm font-semibold text-white"
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-24 px-6">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs tracking-wider"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for opportunities · Hyderabad, India 📍
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight"
            >
              Hi, I'm <br />
              <span className="gradient-text glitch-hover" data-text="Likhitha Varma">
                Likhitha Varma
              </span>{' '}
              <span className="text-pink-400">✨</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl font-medium text-gray-300 min-h-[2.5rem]"
            >
              <Typewriter
                words={[
                  'AI Engineer Aspirant',
                  'QA & Automation Enthusiast',
                  'Cloud & DevOps Explorer',
                  'Problem Solver 🔧',
                ]}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-gray-400 max-w-xl leading-relaxed"
            >
              Computer Science graduate skilled in Python, JavaScript, ReactJS & REST APIs.
              Passionate about AI engineering, automation frameworks, CI/CD workflows and
              building reliable software systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a href="#projects" className="shimmer-btn px-6 py-3 rounded-full font-semibold text-white">
                View My Work →
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-full font-semibold glass hover:bg-pink-500/10 transition-all"
              >
                Let's Connect
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-6 pt-6"
            >
              {[
                { n: '9.43', l: 'GPA' },
                { n: '3+', l: 'Projects' },
                { n: '5%', l: 'Boost • Threat Detection' },
              ].map((s, i) => (
                <div key={i} className="glass px-4 py-3 text-center">
                  <div className="text-2xl font-bold gradient-text">{s.n}</div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex justify-center"
          >
            <CartoonAvatar />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 text-xs tracking-widest">
          <span>SCROLL</span>
          <div className="w-5 h-8 rounded-full border-2 border-pink-400/50 flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-pink-400 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-16">
            <p className="text-pink-400 text-sm tracking-[0.3em] uppercase mb-3">// 01</p>
            <h2 className="text-4xl md:text-6xl font-bold">
              About <span className="gradient-text">Me</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🎯', title: 'Mission', body: 'Build AI-powered systems that automate quality and accelerate innovation.' },
              { icon: '💡', title: 'Vision', body: 'Lead in AI engineering and cloud-native quality assurance frameworks.' },
              { icon: '🚀', title: 'Passion', body: 'Turning complex problems into elegant, reliable software solutions.' },
            ].map((c, i) => (
              <TiltCard key={i}>
                <div className="glass p-8 h-full">
                  <div className="text-5xl mb-4">{c.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 gradient-text">{c.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{c.body}</p>
                </div>
              </TiltCard>
            ))}
          </div>

          <div className="reveal mt-16 grid md:grid-cols-2 gap-8 items-center">
            <div className="glass p-8">
              <h3 className="text-2xl font-bold mb-4">🎓 Education</h3>
              <div className="space-y-2 text-gray-300">
                <p className="text-lg font-semibold">B.Tech — Computer Science</p>
                <p className="text-sm text-gray-400">Anil Neerukonda Institute of Technology and Sciences</p>
                <p className="text-sm text-gray-400">Dec 2021 – Apr 2025</p>
                <div className="mt-4 inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 font-bold">
                  GPA: 9.43 / 10.00
                </div>
              </div>
            </div>
            <div className="glass p-8">
              <h3 className="text-2xl font-bold mb-4">⚡ Quick Facts</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex gap-3"><span className="text-pink-400">▸</span> Loves turning caffeine into clean code ☕</li>
                <li className="flex gap-3"><span className="text-pink-400">▸</span> QA mindset — breaks things on purpose</li>
                <li className="flex gap-3"><span className="text-pink-400">▸</span> AI & LLM enthusiast 🤖</li>
                <li className="flex gap-3"><span className="text-pink-400">▸</span> Strong believer in empathy-driven engineering</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-16">
            <p className="text-pink-400 text-sm tracking-[0.3em] uppercase mb-3">// 02</p>
            <h2 className="text-4xl md:text-6xl font-bold">
              <span className="gradient-text">Experience</span> Timeline
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 timeline-line" />
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative mb-12 md:grid md:grid-cols-2 md:gap-12 ${i % 2 === 0 ? '' : 'md:[&>*:first-child]:col-start-2'}`}
              >
                <div className={`${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:col-start-2'} pl-12 md:pl-0`}>
                  <TiltCard>
                    <div className="glass p-6 h-full">
                      <div className="flex items-center gap-3 mb-3 justify-start md:justify-inherit">
                        <span className="text-3xl">{exp.icon}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${exp.color}`}>
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                      <p className="text-pink-400 font-semibold mb-1">{exp.company}</p>
                      <p className="text-xs text-gray-400 mb-4">{exp.location}</p>
                      <ul className="space-y-2 text-sm text-gray-300 text-left">
                        {exp.points.map((p, j) => (
                          <li key={j} className="flex gap-2">
                            <span className="text-pink-400 mt-1">◆</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard>
                </div>
                <div className="hidden md:block" />
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-8 w-4 h-4 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 ring-4 ring-black shadow-lg shadow-pink-500/50" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="reveal text-center mb-16">
            <p className="text-pink-400 text-sm tracking-[0.3em] uppercase mb-3">// 03</p>
            <h2 className="text-4xl md:text-6xl font-bold">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <TiltCard key={i}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-6 h-full flex flex-col project-card group"
                >
                  <div className={`w-full h-40 rounded-xl bg-gradient-to-br ${p.accent} mb-5 flex items-center justify-center text-6xl relative overflow-hidden`}>
                    <span className="relative z-10 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12">
                      {p.icon}
                    </span>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold">{p.title}</h3>
                    </div>
                    <p className="text-sm text-pink-400 mb-1">{p.subtitle}</p>
                    <p className="text-xs text-gray-500 mb-3">{p.period}</p>
                    <p className="text-sm text-gray-300 leading-relaxed mb-4">{p.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span key={s} className="text-xs px-2 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-16">
            <p className="text-pink-400 text-sm tracking-[0.3em] uppercase mb-3">// 04</p>
            <h2 className="text-4xl md:text-6xl font-bold">
              My <span className="gradient-text">Skills</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items], i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <TiltCard>
                  <div className="glass p-6 h-full">
                    <h3 className="text-xl font-bold mb-5 flex items-center gap-3">
                      <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                        {['⚙️', '💻', '🗄️', '🤝'][i]}
                      </span>
                      {category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map((s) => (
                        <span
                          key={s}
                          className="px-3 py-2 rounded-lg text-sm bg-purple-500/10 border border-purple-500/30 hover:border-pink-400 hover:bg-pink-500/20 hover:scale-105 hover:-translate-y-1 transition-all cursor-default"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          {/* Marquee */}
          <div className="mt-16 py-6 border-y border-purple-500/20 overflow-hidden">
            <div className="marquee">
              <div className="marquee-track">
                {[...Array(2)].flatMap((_, k) =>
                  ['Python', 'JavaScript', 'React.js', 'Node.js', 'REST APIs', 'CI/CD', 'AWS', 'MongoDB', 'MySQL', 'Azure Functions', 'SDLC', 'Software Testing', 'WebSocket', 'HTML/CSS', 'Express.js'].map((s, j) => (
                    <span key={`${k}-${j}`} className="text-3xl font-bold gradient-text whitespace-nowrap">
                      {s} ✦
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS & AWARDS */}
      <section className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="reveal mb-10">
                <p className="text-pink-400 text-sm tracking-[0.3em] uppercase mb-3">// 05</p>
                <h2 className="text-3xl md:text-5xl font-bold">
                  <span className="gradient-text">Certifications</span>
                </h2>
              </div>
              <div className="space-y-4">
                {certifications.map((c, i) => (
                  <TiltCard key={i}>
                    <div className="glass p-5 flex items-center gap-4">
                      <div className="text-4xl">{c.icon}</div>
                      <div>
                        <h4 className="font-bold">{c.name}</h4>
                        <p className="text-sm text-pink-400">{c.org}</p>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>

            <div>
              <div className="reveal mb-10">
                <p className="text-pink-400 text-sm tracking-[0.3em] uppercase mb-3">// 06</p>
                <h2 className="text-3xl md:text-5xl font-bold">
                  <span className="gradient-text">Awards</span>
                </h2>
              </div>
              <div className="space-y-4">
                {awards.map((a, i) => (
                  <TiltCard key={i}>
                    <div className="glass p-5 flex items-start gap-4">
                      <div className="text-4xl float">{a.icon}</div>
                      <div>
                        <h4 className="font-bold">{a.title}</h4>
                        <p className="text-sm text-gray-400 mt-1">{a.detail}</p>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          </div>

          {/* Courses */}
          <div className="mt-16 reveal">
            <p className="text-pink-400 text-sm tracking-[0.3em] uppercase mb-3">// 07</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              Training & <span className="gradient-text">Courses</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {courses.map((c, i) => (
                <div key={i} className="glass p-5 hover:border-pink-400 transition-all">
                  <span className="text-pink-400 mr-2">▸</span>
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="reveal text-center mb-12">
            <p className="text-pink-400 text-sm tracking-[0.3em] uppercase mb-3">// 08</p>
            <h2 className="text-4xl md:text-6xl font-bold">
              Let's <span className="gradient-text">Connect</span> 💫
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">
              Open to AI engineering, QA automation, and cloud roles. Drop a message — I reply faster than a cached API call!
            </p>
          </div>

          <div className="glass p-10 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-pink-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl" />
            <div className="relative space-y-6">
              <div className="text-6xl mb-4 float">📬</div>
              <a
                href="mailto:likhithavarmachinta@gmail.com"
                className="text-2xl md:text-3xl font-bold gradient-text hover:scale-105 inline-block transition-transform"
              >
                likhithavarmachinta@gmail.com
              </a>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                {[
                  { label: '📞 +91 93983 33314', href: 'tel:+919398333314' },
                  { label: '🔗 LinkedIn', href: 'https://linkedin.com/in/likhitha-varma-chinta-980820372/' },
                  { label: '💻 GitHub', href: 'https://github.com/likhithavarma214' },
                  { label: '📍 Hyderabad, India', href: '#' },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 rounded-full glass hover:border-pink-400 hover:bg-pink-500/10 transition-all text-sm"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
              <div className="pt-8">
                <a
                  href="mailto:likhithavarmachinta@gmail.com"
                  className="shimmer-btn inline-block px-8 py-4 rounded-full font-bold text-white"
                >
                  Send a Message →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-10 px-6 border-t border-purple-500/20 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>© 2026 Likhitha Varma Chinta · Designed & built with 💜</p>
          <p className="font-mono text-xs">v1.0 · Built with React + Three.js + Tailwind</p>
        </div>
      </footer>
    </div>
  );
}
