import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { Copy, Check, Menu, X, Terminal, GitCommit, Search, ArrowRight, Shield, Layers, Box, Cpu } from 'lucide-react';
import './index.css';

// --- CSS INJECTION & SYSTEM ---
const GlobalStyles = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500&family=JetBrains+Mono:wght@400;500&display=swap');

    :root {
      /* High-End Monochrome Aesthetic */
      --bg: #000000; 
      --surface: #0a0a0a;
      --surface-raised: #141414;
      --border: #222222;
      --border-hover: #3a3a3a;
      --text: #ededed;
      --text-muted: #888888;
      --text-subtle: #444444;
      
      --accent: #ffffff;
      --green: #10b981;
      --amber: #f59e0b;
    }

    body {
      background-color: var(--bg);
      color: var(--text-muted);
      font-family: 'Inter', sans-serif;
      -webkit-font-smoothing: antialiased;
      line-height: 1.7;
      overflow-x: hidden;
    }

    h1, h2, h3, h4, h5, h6, .font-sans { font-family: 'Inter', sans-serif; }
    pre, code, .font-mono { font-family: 'JetBrains Mono', monospace; }

    /* Custom Scrollbar */
    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--text-subtle); }
    html { scroll-behavior: smooth; }

    /* --- PREMIUM ANIMATIONS --- */
    
    @keyframes blurFadeInUp {
      from { opacity: 0; transform: translateY(30px); filter: blur(12px); }
      to { opacity: 1; transform: translateY(0); filter: blur(0px); }
    }
    .animate-fade-in-up { 
      animation: blurFadeInUp 800ms cubic-bezier(0.16, 1, 0.3, 1) forwards; 
      opacity: 0; 
    }
    
    @keyframes expandLine {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }
    .animate-expand-line { 
      animation: expandLine 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; 
      transform-origin: left; 
      transform: scaleX(0); 
    }

    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
    .animate-blink { animation: blink 1s step-end infinite; }

    /* Animated Grid */
    @keyframes scrollGrid {
      from { background-position: 0 0; }
      to { background-position: 0 40px; }
    }
    .bg-grid {
      background-size: 40px 40px;
      background-image: 
        linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
      animation: scrollGrid 3s linear infinite;
    }

    /* Ambient Data Nodes */
    @keyframes driftUp {
      from { transform: translateY(100vh) scale(0.5); opacity: 0; }
      10% { opacity: 0.3; }
      90% { opacity: 0.3; }
      to { transform: translateY(-100px) scale(1.5); opacity: 0; }
    }
    .data-node {
      position: absolute;
      width: 2px;
      height: 2px;
      background-color: #888888;
      border-radius: 50%;
      pointer-events: none;
      animation: driftUp linear infinite;
    }

    /* Silver Shimmer Text Effect */
    @keyframes shimmer {
      to { background-position: 200% center; }
    }
    .text-shimmer {
      background: linear-gradient(110deg, #888888 20%, #ffffff 40%, #ffffff 60%, #888888 80%);
      background-size: 200% auto;
      color: transparent;
      -webkit-background-clip: text;
      background-clip: text;
      animation: shimmer 5s linear infinite;
    }

    /* Gentle Floating */
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }
    .animate-float { animation: float 6s ease-in-out infinite; }

    /* Scanline Overlay for Terminal */
    .scanlines::before {
      content: " ";
      display: block;
      position: absolute;
      top: 0; left: 0; bottom: 0; right: 0;
      background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
      z-index: 10;
      background-size: 100% 4px, 3px 100%;
      pointer-events: none;
    }

    /* Command Box Update Pulse */
    @keyframes updatePulse {
      0% { box-shadow: inset 0 0 0 1px #222; background-color: #141414; }
      50% { box-shadow: inset 0 0 0 1px #555; background-color: #1a1a1a; }
      100% { box-shadow: inset 0 0 0 1px #222; background-color: #141414; }
    }
    .animate-update-pulse { animation: updatePulse 400ms ease-out; }

    /* Staggered delays */
    .delay-100 { animation-delay: 100ms; }
    .delay-200 { animation-delay: 200ms; }
    .delay-300 { animation-delay: 300ms; }
    .delay-400 { animation-delay: 400ms; }
    .delay-500 { animation-delay: 500ms; }

    /* White Spotlight Card */
    .spotlight-card::before {
      content: "";
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255, 255, 255, 0.05), transparent 40%);
      z-index: 0;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.3s;
    }
    .spotlight-card:hover::before { opacity: 1; }
  `}} />
);

// --- HOOKS ---
const useCopyToClipboard = () => {
  const [isCopied, setIsCopied] = useState(false);
  const copy = (text) => {
    try {
      // Fallback for iframe environments where navigator.clipboard is restricted
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      textArea.remove();
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy text: ", error);
    }
  };
  return [isCopied, copy];
};

const useIntersectionObserver = (options = { threshold: 0.1 }) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.disconnect();
      }
    }, options);
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);
  return [ref, isIntersecting];
};

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setProgress(scroll);
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 h-[2px] z-[60] w-full bg-transparent">
      <div className="h-full bg-[#ededed]" style={{ width: `${progress * 100}%`, transition: 'width 0.1s ease-out' }} />
    </div>
  );
};

// --- SHARED COMPONENTS ---
const CodePill = ({ text, className = '' }) => {
  const [isCopied, copy] = useCopyToClipboard();
  return (
    <button onClick={() => copy(text)} className={`group relative flex items-center justify-between gap-3 bg-[#0a0a0a] border border-[#222222] hover:border-[#444444] hover:shadow-[0_0_15px_rgba(255,255,255,0.05)] rounded-[6px] px-[14px] py-[8px] transition-all duration-300 ${className}`}>
      <span className="font-mono text-[13px] text-[#ededed] truncate">{text}</span>
      {isCopied ? <Check size={14} className="text-[#10b981] shrink-0" /> : <Copy size={14} className="text-[#888888] group-hover:text-[#ededed] transition-colors shrink-0" />}
    </button>
  );
};

const Button = ({ children, variant = 'primary', onClick, className = '' }) => {
  const baseStyle = "inline-flex items-center justify-center rounded-[6px] text-[13px] font-medium transition-all duration-300 px-[16px] py-[10px] relative overflow-hidden group";
  if (variant === 'primary') {
    return (
      <button onClick={onClick} className={`${baseStyle} bg-[#ededed] text-[#000000] hover:bg-white hover:scale-[1.03] shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] ${className}`}>
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </button>
    );
  }
  return (
    <button onClick={onClick} className={`${baseStyle} bg-[#0a0a0a] border border-[#222222] hover:border-[#ededed] hover:text-[#000000] hover:bg-[#ededed] text-[#ededed] ${className}`}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};

const AnimatedCounter = ({ target, duration = 2000, prefix = "", suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useIntersectionObserver();

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
};

// --- INSTALL WIDGET (HERO) ---
const HeroInstallWidget = () => {
  const [manager, setManager] = useState('pypi');
  const [isCopied, copy] = useCopyToClipboard();
  
  const commands = {
    pypi: 'pip install aigen-cli',
    npm: 'npm install -g @bhriguverma/aigen-cli',
    npx: 'npx @bhriguverma/aigen-cli'
  };

  return (
    <div className="flex items-center bg-[#0a0a0a] border border-[#222222] rounded-[8px] p-1 shadow-[0_0_20px_rgba(255,255,255,0.02)] hover:border-[#3a3a3a] transition-all w-full sm:w-auto h-[46px]">
      {/* Inner Tab Switcher */}
      <div className="flex items-center gap-0.5 bg-[#141414] rounded-[6px] p-0.5 border border-[#222222] shrink-0 h-full">
        {['pypi', 'npm', 'npx'].map((m) => (
          <button 
            key={m}
            onClick={() => setManager(m)}
            className={`px-3 py-1 text-[11px] font-mono rounded-[4px] transition-all duration-200 h-full flex items-center justify-center ${
              manager === m 
                ? 'bg-[#2a2a2a] text-[#ededed] shadow-sm' 
                : 'text-[#888888] hover:text-[#ededed]'
            }`}
          >
            {m === 'pypi' ? 'PyPI' : m.toUpperCase()}
          </button>
        ))}
      </div>
      
      {/* Command Display */}
      <div className="px-4 font-mono text-[13px] text-[#ededed] min-w-[220px] text-left truncate">
        {commands[manager]}
      </div>
      
      {/* Copy Action */}
      <button 
        onClick={() => copy(commands[manager])}
        className="p-2 mr-0.5 hover:bg-[#1a1a1a] rounded-[6px] transition-colors shrink-0 group h-full flex items-center justify-center"
      >
        {isCopied ? <Check size={14} className="text-[#10b981]" /> : <Copy size={14} className="text-[#888888] group-hover:text-[#ededed]" />}
      </button>
    </div>
  );
};

// --- NAVIGATION ---
const Nav = ({ currentPage, setPage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Docs', id: 'docs' },
    { label: 'Changelog', id: 'changelog' },
  ];

  return (
    <>
      <nav className={`fixed top-[2px] w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#000000]/80 backdrop-blur-xl border-b border-[#222222] py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent border-b border-transparent py-5'}`}>
        <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center cursor-pointer group" onClick={() => setPage('home')}>
            <span className="font-mono text-[16px] text-[#ededed] tracking-tight transition-colors">aigen</span>
            <span className="font-mono text-[16px] text-[#888888] animate-blink">_</span>
          </div>
          <div className="hidden md:flex items-center gap-8 bg-[#0a0a0a]/50 border border-[#222222] rounded-full px-6 py-2 backdrop-blur-md shadow-[inset_0_0_10px_rgba(255,255,255,0.02)] hover:border-[#3a3a3a] transition-colors duration-300">
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => setPage(link.id)} className={`text-[13px] transition-colors duration-150 ${currentPage === link.id ? 'text-[#ededed]' : 'text-[#888888] hover:text-[#ededed]'}`}>
                {link.label}
              </button>
            ))}
            <button onClick={() => window.open('https://github.com/bhrigu-verma', '_blank')} className="text-[13px] text-[#888888] hover:text-[#ededed] transition-colors duration-150">GitHub</button>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <Button variant="primary" onClick={() => setPage('docs')}>Get Started <ArrowRight size={14}/></Button>
          </div>
          <button className="md:hidden text-[#ededed]" onClick={() => setMobileMenuOpen(true)}><Menu size={20} /></button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#000000] flex flex-col p-6 animate-fade-in-up">
          <div className="flex justify-between items-center mb-8">
            <div className="font-mono text-[16px] text-[#ededed]">aigen<span className="text-[#888888]">_</span></div>
            <button onClick={() => setMobileMenuOpen(false)} className="text-[#ededed]"><X size={20} /></button>
          </div>
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => { setPage(link.id); setMobileMenuOpen(false); }} className="text-left text-[18px] text-[#ededed]">{link.label}</button>
            ))}
            <div className="h-[1px] bg-[#222222] w-full my-4" />
            <Button variant="primary" onClick={() => { setPage('docs'); setMobileMenuOpen(false); }} className="w-fit">Get Started</Button>
          </div>
        </div>
      )}
    </>
  );
};

// --- TERMINAL RENDER ENGINE ---
const TerminalSequence = () => {
  const [step, setStep] = useState(0);
  const [ref, inView] = useIntersectionObserver({ threshold: 0.5 });
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (inView && !hasStarted) setHasStarted(true);
  }, [inView, hasStarted]);

  const advance = () => setStep(s => s + 1);

  const sequence = [
    { id: 0, type: 'cmd', text: "aigen auth gemini" },
    { id: 1, type: 'task', text: "Opening browser for authentication...", duration: 1200 },
    { id: 2, type: 'success', text: "Session saved for gemini" },
    { id: 3, type: 'cmd', text: "aigen run legal-qa.yaml" },
    { id: 4, type: 'print', text: "Loading config: legal-qa.yaml" },
    { id: 5, type: 'print', text: "Target: 500 items · Agents: 2 · Platform: gemini" },
    { id: 6, type: 'progress', agents: [
      { name: 'Agent 1', total: 250, speed: 20 },
      { name: 'Agent 2', total: 250, speed: 30, delay: 400 }
    ]},
    { id: 7, type: 'print', text: "Items collected: 500  ·  Duplicates removed: 4" },
    { id: 8, type: 'success', text: "Dataset saved → output/legal-qa/dataset.json" }
  ];

  return (
    <section className="py-[100px] px-6 relative z-20" ref={ref}>
      <div className="max-w-[800px] mx-auto">
        <div className="rounded-[8px] bg-[#000000] border border-[#222222] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(255,255,255,0.03)] relative">
          
          <div className="h-10 bg-[#0a0a0a] border-b border-[#222222] flex items-center px-4 relative z-20">
            <div className="flex gap-2 absolute left-4">
              <div className="w-3 h-3 rounded-full bg-[#333333]"></div>
              <div className="w-3 h-3 rounded-full bg-[#333333]"></div>
              <div className="w-3 h-3 rounded-full bg-[#333333]"></div>
            </div>
            <div className="w-full text-center font-mono text-[12px] text-[#888888]">aigen — zsh</div>
          </div>
          
          {/* CRT Scanline Overlay */}
          <div className="scanlines absolute inset-0 mt-10 pointer-events-none"></div>

          <div className="p-6 min-h-[320px] flex flex-col gap-1.5 bg-[#000000] relative z-10">
            {sequence.map((item, index) => (
              <TerminalLine 
                key={item.id} 
                item={item} 
                isActive={hasStarted && step === index} 
                isPast={hasStarted && step > index} 
                onComplete={() => { if (step === index) advance(); }} 
              />
            ))}
            {hasStarted && step >= sequence.length && (
              <div className="font-mono text-[13px] text-[#ededed] mt-2 animate-blink">_</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const TerminalLine = ({ item, isActive, isPast, onComplete }) => {
  if (item.type === 'cmd') {
    const [text, setText] = useState('');
    useEffect(() => {
      if (!isActive && !isPast) return;
      if (isPast) { setText(item.text); return; }
      let i = 0;
      const timer = setInterval(() => {
        setText(item.text.substring(0, i + 1));
        i++;
        if (i === item.text.length) {
          clearInterval(timer);
          setTimeout(onComplete, 300);
        }
      }, 30);
      return () => clearInterval(timer);
    }, [isActive, isPast, item.text, onComplete]);

    if (!isActive && !isPast) return null;
    return (
      <div className="font-mono text-[13px]">
        <span className="text-[#888888]">$</span> <span className="text-[#ededed]">{text}</span>
        {isActive && <span className="animate-blink bg-[#888888] w-[8px] h-[15px] inline-block align-middle ml-1"></span>}
      </div>
    );
  }

  if (item.type === 'task') {
    const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
    const [frame, setFrame] = useState(0);

    useEffect(() => {
      if (!isActive) return;
      const timer = setInterval(() => setFrame(f => (f + 1) % frames.length), 80);
      const finish = setTimeout(() => {
        clearInterval(timer);
        onComplete();
      }, item.duration || 1000);
      return () => { clearInterval(timer); clearTimeout(finish); }
    }, [isActive, item.duration, onComplete]);

    if (!isActive && !isPast) return null;
    if (isPast) return <div className="font-mono text-[13px] text-[#888888]">  {item.text}</div>;
    return <div className="font-mono text-[13px] text-[#888888]">  <span className="text-[#ededed] w-[15px] inline-block">{frames[frame]}</span> {item.text}</div>;
  }

  if (item.type === 'print' || item.type === 'success') {
    useEffect(() => {
      if (isActive) setTimeout(onComplete, 150);
    }, [isActive, onComplete]);

    if (!isActive && !isPast) return null;
    return (
      <div className="font-mono text-[13px] text-[#888888]">
        {item.type === 'success' ? <><span className="text-[#ededed]">  ✓</span>  <span className="text-[#ededed]">{item.text}</span></> : <>  {item.text}</>}
      </div>
    );
  }

  if (item.type === 'progress') {
    return <ProgressBars agents={item.agents} isActive={isActive} isPast={isPast} onComplete={onComplete} />;
  }
  return null;
};

const ProgressBars = ({ agents, isActive, isPast, onComplete }) => {
  const [progresses, setProgresses] = useState(agents.map(() => 0));

  useEffect(() => {
    if (isPast) {
      setProgresses(agents.map(a => a.total));
      return;
    }
    if (!isActive) return;

    let completed = 0;
    const timers = agents.map((agent, index) => {
      return setTimeout(() => {
        let curr = 0;
        const tick = setInterval(() => {
          curr += Math.floor(Math.random() * 5) + 2; 
          if (curr >= agent.total) curr = agent.total;
          
          setProgresses(prev => {
            const next = [...prev];
            next[index] = curr;
            return next;
          });

          if (curr === agent.total) {
            clearInterval(tick);
            completed++;
            if (completed === agents.length) {
              setTimeout(onComplete, 300);
            }
          }
        }, agent.speed);
      }, agent.delay || 0);
    });
    return () => timers.forEach(clearTimeout);
  }, [isActive, isPast, agents, onComplete]);

  if (!isActive && !isPast) return null;

  return (
    <div className="flex flex-col gap-1 my-1">
      {agents.map((agent, i) => {
        const p = progresses[i];
        const percent = Math.floor((p / agent.total) * 100);
        const barLength = 20;
        const filledChars = Math.floor((percent / 100) * barLength);
        const emptyChars = barLength - filledChars;
        const bar = '█'.repeat(filledChars) + '░'.repeat(emptyChars);
        
        return (
          <div key={i} className="flex items-center gap-4 font-mono text-[13px] text-[#888888] whitespace-nowrap overflow-hidden">
            <span className="w-[60px] text-[#ededed] shrink-0 text-right">{agent.name}</span>
            <span className="w-[50px] shrink-0">gemini</span>
            <span className={`shrink-0 tracking-[0.05em] ${percent === 100 ? "text-[#ededed]" : "text-[#444444]"}`}>
              {bar}
            </span>
            <span className="w-[40px] shrink-0 text-right">{percent}%</span>
          </div>
        );
      })}
    </div>
  );
};

// --- LANDING PAGE SECTIONS ---

const Hero = ({ setPage }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  // Generate random data nodes for the ambient background
  const [nodes, setNodes] = useState([]);
  useEffect(() => {
    const newNodes = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${Math.random() * 10 + 10}s`,
      delay: `-${Math.random() * 10}s`
    }));
    setNodes(newNodes);
  }, []);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section 
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="min-h-screen flex flex-col items-center justify-center pt-24 px-6 relative overflow-hidden bg-[#000000]"
    >
      {/* Ambient Data Nodes Layer */}
      <div className="absolute inset-0 pointer-events-none">
        {nodes.map(node => (
          <div 
            key={node.id} 
            className="data-node" 
            style={{ 
              left: node.left, 
              animationDuration: node.duration, 
              animationDelay: node.delay 
            }} 
          />
        ))}
      </div>

      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-60"></div>
      
      {/* Interactive Mouse Spotlight */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.06), transparent 40%)`,
        }}
      />

      <div className="max-w-[1100px] w-full flex flex-col items-center text-center relative z-10">
        <div className="animate-fade-in-up inline-flex items-center gap-2 border border-[#222222] bg-[#0a0a0a]/80 backdrop-blur-md rounded-full px-4 py-1.5 mb-8 shadow-[0_0_15px_rgba(255,255,255,0.03)] transition-all hover:border-[#444] cursor-default">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ededed] animate-pulse"></span>
          <span className="font-mono text-[12px] text-[#888888]">v2.0 is live on NPM & PyPI</span>
        </div>

        <h1 className="text-[48px] md:text-[72px] font-[500] tracking-[-0.04em] leading-[1.05] mb-6 flex flex-col items-center relative">
          {/* Subtle static glow behind text */}
          <div className="absolute inset-0 bg-white opacity-[0.02] blur-[40px] rounded-full"></div>
          
          <span className="text-shimmer animate-fade-in-up delay-100 relative inline-block pb-2 px-4">
            Generate datasets.
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ededed] origin-left animate-expand-line block delay-400"></span>
          </span>
          <span className="text-[#888888] animate-fade-in-up delay-200">No API keys needed.</span>
        </h1>

        <p className="animate-fade-in-up delay-300 text-[16px] text-[#888888] max-w-[580px] leading-[1.7] mb-10 mix-blend-screen">
          aigen-cli drives Gemini, ChatGPT, Claude, and Perplexity through your browser using your existing login. <strong className="font-medium text-[#ededed]">Zero configuration. Zero rate limit anxiety.</strong> Just your YAML config and a command.
        </p>

        <div className="animate-fade-in-up delay-400 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10 w-full max-w-[800px] justify-center relative">
          <Button variant="primary" onClick={() => setPage('docs')} className="h-[46px] w-full sm:w-auto shrink-0 text-[14px]">Read the docs <ArrowRight size={16}/></Button>
          <HeroInstallWidget />
        </div>

        <div className="animate-fade-in-up delay-500 font-mono text-[12px] text-[#444444] flex items-center gap-3">
          <span>macOS</span><span className="w-1 h-1 rounded-full bg-[#444444]"></span>
          <span>Linux</span><span className="w-1 h-1 rounded-full bg-[#444444]"></span>
          <span>Windows</span><span className="w-1 h-1 rounded-full bg-[#444444]"></span>
          <span>Node & Python Support</span>
        </div>
      </div>
    </section>
  );
};

// Extracted 3D Card Component for Bento Features
const BentoCard = ({ children, className, delayClass }) => {
  const [ref, inView] = useIntersectionObserver();
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Spotlight variables
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);

    // 3D Tilt calculation
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4; // Max 4 degrees tilt
    const rotateY = ((x - centerX) / centerX) * 4;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div 
      ref={(node) => { ref.current = node; cardRef.current = node; }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.15s ease-out' }}
      className={`spotlight-card relative overflow-hidden bg-[#0a0a0a] border border-[#222222] rounded-[16px] p-8 group ${className} ${inView ? `animate-fade-in-up ${delayClass}` : 'opacity-0'}`}
    >
      {children}
    </div>
  );
};

const BentoFeatures = () => {
  const [ref, inView] = useIntersectionObserver();

  return (
    <section className="py-[120px] px-6 relative" ref={ref}>
      <div className="max-w-[1100px] mx-auto">
        <div className={`mb-16 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-[32px] md:text-[40px] font-[500] text-[#ededed] tracking-[-0.02em] mb-4">Built for scale.</h2>
          <p className="text-[16px] text-[#888888] max-w-[600px]">Enterprise-grade generation features without the enterprise setup tax.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <BentoCard className="md:col-span-2" delayClass="delay-100">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
               <Shield size={120} className="text-[#ededed]" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-[8px] bg-[#141414] border border-[#222222] flex items-center justify-center mb-6 text-[#ededed]">
                <Shield size={24} />
              </div>
              <h3 className="text-[20px] font-medium text-[#ededed] mb-3">Zero API Dependency</h3>
              <p className="text-[15px] text-[#888888] max-w-[400px]">Uses your existing browser session. No keys to manage, rotate, or pay for. Bypass strict API limits entirely.</p>
            </div>
          </BentoCard>

          <BentoCard delayClass="delay-200">
            <div className="w-10 h-10 rounded-[8px] bg-[#141414] border border-[#222222] flex items-center justify-center mb-6 text-[#ededed]">
              <Cpu size={20} />
            </div>
            <h3 className="text-[18px] font-medium text-[#ededed] mb-3">Multi-Agent Parallel</h3>
            <p className="text-[14px] text-[#888888]">Spawn multiple headless Chrome agents simultaneously. Multiply your throughput exponentially.</p>
          </BentoCard>

          <BentoCard delayClass="delay-300">
            <div className="w-10 h-10 rounded-[8px] bg-[#141414] border border-[#222222] flex items-center justify-center mb-6 text-[#ededed]">
               <Layers size={20} />
            </div>
            <h3 className="text-[18px] font-medium text-[#ededed] mb-3">Smart Deduplication</h3>
            <p className="text-[14px] text-[#888888]">Exact fingerprint matching + semantic TF-IDF dedup ensures every generated item is unique.</p>
          </BentoCard>

          <BentoCard className="md:col-span-2" delayClass="delay-400">
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              <div className="flex-1">
                <div className="w-10 h-10 rounded-[8px] bg-[#141414] border border-[#222222] flex items-center justify-center mb-6 text-[#ededed]">
                   <Box size={20} />
                </div>
                <h3 className="text-[18px] font-medium text-[#ededed] mb-3">Multiple Formats</h3>
                <p className="text-[14px] text-[#888888]">JSON, CSV, and JSONL out of the box. Includes native HuggingFace integration to push datasets directly.</p>
              </div>
              <div className="flex-1 bg-[#141414] rounded-[8px] p-4 border border-[#222222] w-full font-mono text-[12px] text-[#888888] shadow-inner">
                 <div><span className="text-[#888888]">format:</span> <span className="text-[#ededed]">"jsonl"</span></div>
                 <div><span className="text-[#888888]">push_to_hub:</span></div>
                 <div><span className="text-[#888888]">  repo:</span> <span className="text-[#ededed]">"user/legal-qa"</span></div>
                 <div><span className="text-[#888888]">  private:</span> <span className="text-[#ededed]">true</span></div>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
};

const InteractiveYAML = () => {
  const [ref, inView] = useIntersectionObserver();
  const [activeTooltip, setActiveTooltip] = useState(null);

  const tooltips = {
    agents: "Runs 4 hidden Chrome tabs simultaneously.",
    topic_pool: "Cycles through these topics dynamically to ensure diversity.",
    dedup: "Prevents the model from generating duplicate answers."
  };

  return (
    <section className="py-[120px] px-6 bg-[#000000] border-y border-[#222222]" ref={ref}>
      <div className={`max-w-[1100px] mx-auto ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
        <div className="text-center mb-12">
          <h2 className="text-[32px] md:text-[40px] font-[500] text-[#ededed] tracking-[-0.02em] mb-4">Declarative config.</h2>
          <p className="text-[16px] text-[#888888] max-w-[600px] mx-auto">Describe what you want. The engine handles the prompting, batching, parsing, and retries.</p>
        </div>

        <div className="bg-[#0a0a0a] border border-[#222222] rounded-[12px] p-6 font-mono text-[13px] leading-[1.8] relative shadow-xl overflow-x-auto hover:border-[#3a3a3a] transition-colors duration-500">
          <pre>
            <code>
              <span className="text-[#888888]">project:</span> <span className="text-[#ededed]">"medical-qa-dataset"</span>{'\n'}
              <span className="text-[#888888]">target:</span> <span className="text-[#ededed]">5000</span>{'\n'}
              
              <div className="relative inline-block" onMouseEnter={() => setActiveTooltip('agents')} onMouseLeave={() => setActiveTooltip(null)}>
                <span className="text-[#888888]">agents:</span> <span className="text-[#ededed]">4</span>
                <span className="absolute -left-3 top-2 w-1.5 h-1.5 bg-[#ededed] rounded-full animate-pulse"></span>
                {activeTooltip === 'agents' && <div className="absolute left-10 top-0 bg-[#141414] border border-[#222222] p-2 rounded text-[#ededed] w-[200px] z-10 text-[12px] shadow-2xl animate-fade-in-up" style={{animationDuration: '200ms', animationDelay: '0ms'}}>{tooltips.agents}</div>}
              </div>{'\n'}
              
              <span className="text-[#888888]">platforms:</span> [<span className="text-[#ededed]">"gemini"</span>, <span className="text-[#ededed]">"claude"</span>]{'\n'}
              <span className="text-[#888888]">schema:</span>{'\n'}
              <span className="text-[#888888]">  fields:</span> [<span className="text-[#ededed]">symptom, diagnosis, urgency</span>]{'\n'}
              
              <div className="relative inline-block mt-2" onMouseEnter={() => setActiveTooltip('topic_pool')} onMouseLeave={() => setActiveTooltip(null)}>
                <span className="text-[#888888]">topic_pool:</span>
                <span className="absolute -left-3 top-2 w-1.5 h-1.5 bg-[#ededed] rounded-full animate-pulse"></span>
                {activeTooltip === 'topic_pool' && <div className="absolute left-24 top-0 bg-[#141414] border border-[#222222] p-2 rounded text-[#ededed] w-[200px] z-10 text-[12px] shadow-2xl animate-fade-in-up" style={{animationDuration: '200ms', animationDelay: '0ms'}}>{tooltips.topic_pool}</div>}
              </div>{'\n'}
              <span className="text-[#888888]">  - category:</span> <span className="text-[#ededed]">"Cardiology"</span>{'\n'}
              <span className="text-[#888888]">  - category:</span> <span className="text-[#ededed]">"Neurology"</span>{'\n'}
              <span className="text-[#888888]">validators:</span>{'\n'}
              
              <div className="relative inline-block" onMouseEnter={() => setActiveTooltip('dedup')} onMouseLeave={() => setActiveTooltip(null)}>
                <span className="text-[#888888]">  dedup:</span> <span className="text-[#ededed]">true</span>
                <span className="absolute -left-3 top-2 w-1.5 h-1.5 bg-[#ededed] rounded-full animate-pulse"></span>
                {activeTooltip === 'dedup' && <div className="absolute left-20 top-0 bg-[#141414] border border-[#222222] p-2 rounded text-[#ededed] w-[200px] z-10 text-[12px] shadow-2xl animate-fade-in-up" style={{animationDuration: '200ms', animationDelay: '0ms'}}>{tooltips.dedup}</div>}
              </div>
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
};

const DataCounters = () => {
  const [ref, inView] = useIntersectionObserver();
  return (
    <section className="py-[80px] px-6 border-b border-[#222222]" ref={ref}>
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-[#222222]">
        <div className={`pt-6 md:pt-0 ${inView ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
          <div className="text-[40px] font-mono text-[#ededed] mb-2"><AnimatedCounter target={0} prefix="$" /></div>
          <div className="text-[14px] text-[#888888]">API Cost for 1M Tokens</div>
        </div>
        <div className={`pt-6 md:pt-0 ${inView ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
          <div className="text-[40px] font-mono text-[#ededed] mb-2"><AnimatedCounter target={100} suffix="%" /></div>
          <div className="text-[14px] text-[#888888]">Rate Limit Bypass</div>
        </div>
        <div className={`pt-6 md:pt-0 ${inView ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
          <div className="text-[40px] font-mono text-[#ededed] mb-2"><AnimatedCounter target={4} suffix="x" /></div>
          <div className="text-[14px] text-[#888888]">Speed with Parallel Agents</div>
        </div>
      </div>
    </section>
  );
};

const InteractivePlayground = () => {
  const [agents, setAgents] = useState(2);
  const [platform, setPlatform] = useState('gemini');
  const [headless, setHeadless] = useState(true);
  const [executor, setExecutor] = useState('global');
  const [pulseTrigger, setPulseTrigger] = useState(0);
  const [ref, inView] = useIntersectionObserver();

  // Trigger pulse animation when config changes
  useEffect(() => {
    setPulseTrigger(prev => prev + 1);
  }, [agents, platform, headless, executor]);

  return (
    <section className="py-[120px] px-6" ref={ref}>
      <div className={`max-w-[1100px] mx-auto bg-[#0a0a0a] border border-[#222222] rounded-[16px] overflow-hidden flex flex-col md:flex-row shadow-2xl ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
        
        {/* Controls */}
        <div className="p-8 md:w-1/3 border-b md:border-b-0 md:border-r border-[#222222] bg-[#000000]">
          <h3 className="text-[20px] font-medium text-[#ededed] mb-6">Build your run</h3>
          
          <div className="space-y-6">
            <div>
              <label className="text-[13px] text-[#888888] block mb-2">Executor Environment</label>
              <select 
                value={executor} onChange={(e) => setExecutor(e.target.value)}
                className="w-full bg-[#141414] border border-[#222222] text-[#ededed] text-[14px] rounded-[6px] p-2.5 outline-none focus:border-[#444444] transition-colors"
              >
                <option value="global">Global (pip / npm -g)</option>
                <option value="npx">NPX (Run without install)</option>
              </select>
            </div>
            
            <div>
              <label className="text-[13px] text-[#888888] block mb-2">Platform</label>
              <select 
                value={platform} onChange={(e) => setPlatform(e.target.value)}
                className="w-full bg-[#141414] border border-[#222222] text-[#ededed] text-[14px] rounded-[6px] p-2.5 outline-none focus:border-[#444444] transition-colors"
              >
                <option value="gemini">Gemini</option>
                <option value="claude">Claude</option>
                <option value="chatgpt">ChatGPT</option>
              </select>
            </div>

            <div>
              <label className="text-[13px] text-[#888888] block mb-2">Parallel Agents: {agents}</label>
              <input 
                type="range" min="1" max="10" value={agents} onChange={(e) => setAgents(e.target.value)}
                className="w-full accent-[#ededed]"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
               <button 
                  onClick={() => setHeadless(!headless)}
                  className={`w-10 h-5 rounded-full relative transition-colors ${headless ? 'bg-[#ededed]' : 'bg-[#222222]'}`}
               >
                 <div className={`w-3.5 h-3.5 bg-black rounded-full absolute top-[3px] transition-transform ${headless ? 'left-[22px]' : 'left-[3px] bg-white'}`}></div>
               </button>
               <span className="text-[14px] text-[#ededed]">Headless Mode</span>
            </div>
          </div>
        </div>

        {/* Output */}
        <div className="p-8 flex-1 flex flex-col justify-center">
           <div className="font-mono text-[11px] tracking-[0.12em] text-[#444444] uppercase mb-4">Generated Command</div>
           <div 
             key={pulseTrigger} 
             className="bg-[#141414] border border-[#222222] p-4 rounded-[8px] font-mono text-[14px] text-[#ededed] mb-6 shadow-inner overflow-x-auto whitespace-nowrap animate-update-pulse"
           >
             <span className="text-[#888888]">{executor === 'npx' ? 'npx @bhriguverma/aigen-cli' : 'aigen'}</span> run dataset.yaml <br/>
             &nbsp;&nbsp;<span className="text-[#888888]">--platform</span> {platform} <br/>
             &nbsp;&nbsp;<span className="text-[#888888]">--agents</span> {agents} <br/>
             &nbsp;&nbsp;{headless ? <span className="text-[#888888]">--headless</span> : <span className="text-[#888888]">--headed</span>}
           </div>
           
           <div className="flex items-center gap-2 text-[13px] text-[#888888]">
              <Terminal size={14}/>
              Executes in <strong className="text-[#ededed] transition-all">~{(1000/agents).toFixed(0)} seconds</strong> for 1k items.
           </div>
        </div>
      </div>
    </section>
  );
};


const Footer = () => (
  <footer className="border-t border-[#222222] pt-16 pb-8 px-6 bg-[#000000] relative z-10">
    <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 mb-16">
      <div className="md:col-span-2">
        <div className="font-mono text-[16px] text-[#ededed] mb-4">aigen<span className="text-[#888888]">_</span></div>
        <p className="text-[13px] text-[#888888] max-w-[280px] leading-relaxed">A zero-API dataset generation toolkit built for machine learning engineers who prefer building models over fighting rate limits.</p>
      </div>
      <div className="flex flex-col gap-3">
        <h4 className="text-[14px] font-medium text-[#ededed] mb-2">Product</h4>
        <a href="#" className="text-[13px] text-[#888888] hover:text-[#ededed] transition-colors w-fit">Documentation</a>
        <a href="#" className="text-[13px] text-[#888888] hover:text-[#ededed] transition-colors w-fit">Changelog</a>
        <a href="https://pypi.org/project/aigen-cli" target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#888888] hover:text-[#ededed] transition-colors w-fit">PyPI Package</a>
        <a href="https://www.npmjs.com/package/@bhriguverma/aigen-cli" target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#888888] hover:text-[#ededed] transition-colors w-fit">NPM Package</a>
      </div>
      <div className="flex flex-col gap-3">
        <h4 className="text-[14px] font-medium text-[#ededed] mb-2">Connect</h4>
        <a href="https://www.linkedin.com/in/bhrigu-verma-89090a273/" target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#888888] hover:text-[#ededed] transition-colors w-fit">LinkedIn</a>
        <a href="https://github.com/bhrigu-verma" target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#888888] hover:text-[#ededed] transition-colors w-fit">Creator GitHub</a>
        <a href="mailto:bhriguverma11@gmail.com" className="text-[13px] text-[#888888] hover:text-[#ededed] transition-colors w-fit">Contact Email</a>
      </div>
    </div>
    <div className="max-w-[1100px] mx-auto border-t border-[#222222] pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-[#444444]">
      <div>© {new Date().getFullYear()} aigen-cli. Made by Bhrigu Verma.</div>
      <div>Made with Selenium, Textual, and stubbornness.</div>
    </div>
  </footer>
);

// --- CHANGELOG PAGE ---
const ChangelogPage = () => {
  const releases = [
    {
      version: "v2.0.0",
      date: "April 28, 2026",
      tag: "Major Release",
      notes: [
        "Published native packages on both PyPI (`aigen-cli`) and NPM (`@bhriguverma/aigen-cli`).",
        "Introduced true multi-agent parallel processing utilizing distinct headless Chrome sessions.",
        "Added robust session-cookie management encrypted via Fernet in system keyring.",
        "New CLI interactive dashboard built with Textual for real-time progress monitoring.",
        "Breaking: Deprecated the `--single-thread` flag in favor of `--agents 1`."
      ]
    },
    {
      version: "v1.4.2",
      date: "March 15, 2026",
      tag: "Patch",
      notes: [
        "Fixed selector changes on Claude's updated web interface.",
        "Added automatic retry with exponential backoff on 429 equivalents.",
        "Improved memory handling for runs exceeding 50,000 items."
      ]
    },
    {
      version: "v1.4.0",
      date: "February 2, 2026",
      tag: "Feature",
      notes: [
        "Added native HuggingFace dataset push functionality (`output.push_to_hub`).",
        "Implemented semantic TF-IDF deduplication for validators.",
        "Added Perplexity as a supported generation platform."
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-32 px-6 pb-24 max-w-[800px] mx-auto animate-fade-in-up">
      <h1 className="text-[40px] font-[500] text-[#ededed] tracking-[-0.02em] mb-4">Changelog</h1>
      <p className="text-[16px] text-[#888888] mb-16">All notable changes to the aigen-cli project.</p>
      
      <div className="relative border-l border-[#222222] pl-8 space-y-16">
        {releases.map((release, i) => (
          <div key={i} className="relative">
            <div className="absolute -left-[37px] top-1 w-[11px] h-[11px] rounded-full bg-[#ededed] ring-4 ring-[#000000]"></div>
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 mb-4">
              <h2 className="text-[24px] font-medium text-[#ededed]">{release.version}</h2>
              <span className="text-[13px] text-[#444444] font-mono">{release.date}</span>
              <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full border ${release.tag === 'Major Release' ? 'bg-[#ededed] text-[#000000] border-[#ededed]' : 'bg-[#141414] text-[#888888] border-[#222222]'}`}>{release.tag}</span>
            </div>
            <ul className="space-y-3">
              {release.notes.map((note, j) => (
                <li key={j} className="flex items-start gap-3 text-[15px] text-[#888888]">
                   <GitCommit size={16} className="text-[#444444] mt-1 shrink-0" />
                   <span dangerouslySetInnerHTML={{__html: note.replace(/`([^`]+)`/g, '<code class="bg-[#141414] px-1.5 py-0.5 rounded border border-[#222222] text-[#ededed] font-mono text-[12px]">$1</code>')}} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- DOCS PAGE COMPONENT ---
const DocsPage = () => {
  const [activeSection, setActiveSection] = useState('installation');

  const sidebarSections = {
    "Getting Started": [
      { id: "installation", label: "Installation" },
      { id: "quick-start", label: "Quick Start" },
      { id: "authentication", label: "Authentication" }
    ],
    "Configuration": [
      { id: "yaml-reference", label: "YAML Reference" }
    ],
    "CLI Commands": [
      { id: "cli-reference", label: "CLI Reference" }
    ],
    "Troubleshooting": [
      { id: "troubleshooting", label: "Troubleshooting" }
    ]
  };

  // ScrollSpy logic
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 120) {
          current = section.getAttribute('id');
        }
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const DocCodeBlock = ({ code }) => {
    const [isCopied, copy] = useCopyToClipboard();
    return (
      <div className="relative group bg-[#0a0a0a] border border-[#222222] rounded-[6px] p-4 my-6">
        <button 
          onClick={() => copy(code)}
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-[#141414] border border-[#222222] p-1.5 rounded hover:border-[#3a3a3a]"
        >
          {isCopied ? <Check size={14} className="text-[#10b981]"/> : <Copy size={14} className="text-[#888888] hover:text-[#ededed]"/>}
        </button>
        <pre className="overflow-x-auto">
          <code className="font-mono text-[13px] text-[#ededed] leading-[1.6] whitespace-pre-wrap md:whitespace-pre">{code}</code>
        </pre>
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-32 px-6 pb-24 max-w-[1100px] mx-auto flex flex-col md:flex-row relative animate-fade-in-up">
      
      {/* Mobile Nav Dropdown */}
      <div className="md:hidden w-full mb-8">
        <select 
          className="w-full bg-[#0a0a0a] border border-[#222222] rounded-[6px] p-3 text-[14px] text-[#ededed] focus:outline-none focus:border-[#ededed]"
          onChange={(e) => {
            const el = document.getElementById(e.target.value);
            if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
          }}
          value={activeSection}
        >
          {Object.values(sidebarSections).flat().map(item => (
             <option key={item.id} value={item.id}>{item.label}</option>
          ))}
        </select>
      </div>

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:block w-[240px] shrink-0 sticky top-24 h-[calc(100vh-120px)] overflow-y-auto pr-6">
        <div className="mb-6">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#444444]" />
            <input 
              type="text" 
              placeholder="Search docs..." 
              className="w-full bg-[#0a0a0a] border border-[#222222] rounded-[6px] pl-9 pr-3 py-2 text-[13px] font-mono text-[#ededed] placeholder-[#444444] focus:outline-none focus:border-[#444444] transition-colors"
            />
          </div>
        </div>
        {Object.entries(sidebarSections).map(([sectionTitle, items]) => (
          <div key={sectionTitle} className="mb-8">
            <h4 className="font-mono text-[11px] tracking-[0.12em] text-[#444444] uppercase mb-3">{sectionTitle}</h4>
            <ul className="space-y-2 border-l border-[#222222]">
              {items.map(item => (
                <li key={item.id}>
                  <a 
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById(item.id);
                      if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
                    }}
                    className={`block py-1 pl-3 text-[14px] transition-all duration-150 border-l-[2px] -ml-[1px] ${activeSection === item.id ? 'border-[#ededed] text-[#ededed]' : 'border-transparent text-[#888888] hover:text-[#ededed]'}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:pl-12 max-w-[720px]">
        
        <h1 className="text-[40px] font-[450] text-[#ededed] tracking-[-0.02em] mb-12">Documentation</h1>

        <section id="installation" className="mb-16 scroll-mt-24">
          <h2 className="text-[24px] font-medium text-[#ededed] mb-4">Installation</h2>
          <div className="bg-[#0a0a0a] border-l-[3px] border-[#ededed] rounded-r-[4px] p-4 mb-6">
            <p className="text-[14px] italic text-[#ededed]">aigen-cli is published on both NPM and PyPI. Choose your preferred environment.</p>
          </div>
          
          <h3 className="text-[18px] font-medium text-[#ededed] mb-2 mt-8">Node.js (NPM)</h3>
          <p className="text-[15px] text-[#888888] mb-4">You can run the CLI directly without installing by using <code className="bg-[#141414] px-1.5 py-0.5 border border-[#222222] rounded text-[#ededed] font-mono text-[12px]">npx</code>:</p>
          <DocCodeBlock code={`npx @bhriguverma/aigen-cli auth gemini\nnpx @bhriguverma/aigen-cli run aigen.yaml`} />
          <p className="text-[15px] text-[#888888] mb-4">Or install globally to use the native <code className="bg-[#141414] px-1.5 py-0.5 border border-[#222222] rounded text-[#ededed] font-mono text-[12px]">aigen</code> command:</p>
          <DocCodeBlock code={`npm install -g @bhriguverma/aigen-cli\naigen auth gemini`} />

          <h3 className="text-[18px] font-medium text-[#ededed] mb-2 mt-8">Python (PyPI)</h3>
          <p className="text-[15px] text-[#888888] mb-4">If you prefer Python environments, install via pip:</p>
          <DocCodeBlock code={`pip install aigen-cli\naigen auth gemini`} />

          <h3 className="text-[18px] font-medium text-[#ededed] mb-2 mt-8">Verify Installation</h3>
          <p className="text-[15px] text-[#888888] mb-4">Run the doctor command to ensure your local browser and driver setup is ready:</p>
          <DocCodeBlock code={`$ aigen doctor\n\n✓ Python/Node environment found\n✓ Chrome installed (v120.0.x)\n✓ ChromeDriver matches Chrome version\n✓ System keyring accessible\n\nStatus: Ready to generate.`} />
        </section>

        <section id="quick-start" className="mb-16 scroll-mt-24">
          <h2 className="text-[24px] font-medium text-[#ededed] mb-4">Quick Start</h2>
          <div className="bg-[#0a0a0a] border-l-[3px] border-[#ededed] rounded-r-[4px] p-4 mb-6">
            <p className="text-[14px] italic text-[#ededed]">From zero to a dataset in under three minutes.</p>
          </div>
          <p className="text-[15px] text-[#888888] mb-4">1. Authenticate with your chosen platform (e.g., Gemini). This will open a browser window for you to log in.</p>
          <DocCodeBlock code="aigen auth gemini" />
          <p className="text-[15px] text-[#888888] mb-4">2. Initialize a blank configuration file.</p>
          <DocCodeBlock code="aigen init --name my-dataset" />
          <p className="text-[15px] text-[#888888] mb-4">3. Edit <code className="bg-[#141414] px-1.5 py-0.5 border border-[#222222] rounded text-[#ededed] font-mono text-[12px]">aigen.yaml</code> to define your schema and topics. Then run the generation:</p>
          <DocCodeBlock code="aigen run aigen.yaml" />
        </section>

        <section id="authentication" className="mb-16 scroll-mt-24">
          <h2 className="text-[24px] font-medium text-[#ededed] mb-4">Authentication</h2>
          <div className="bg-[#0a0a0a] border-l-[3px] border-[#ededed] rounded-r-[4px] p-4 mb-6">
            <p className="text-[14px] italic text-[#ededed]">Sessions are encrypted with Fernet and stored safely in your system keyring.</p>
          </div>
          <p className="text-[15px] text-[#888888] mb-4">
            <code className="bg-[#141414] px-1.5 py-0.5 border border-[#222222] rounded text-[#ededed] font-mono text-[12px]">aigen-cli</code> uses headful browser automation to let you log in normally. 
            It detects successful logins and extracts session cookies. These cookies are persisted across runs so you only need to authenticate once until the platform expires the session.
          </p>
          <DocCodeBlock code={`# Authenticate specific platforms\naigen auth gemini\naigen auth chatgpt\naigen auth claude\naigen auth perplexity`} />
        </section>

        <section id="yaml-reference" className="mb-16 scroll-mt-24">
          <h2 className="text-[24px] font-medium text-[#ededed] mb-4">YAML Reference</h2>
          <div className="bg-[#0a0a0a] border-l-[3px] border-[#ededed] rounded-r-[4px] p-4 mb-6">
            <p className="text-[14px] italic text-[#ededed]">The configuration file is the source of truth for your generation task.</p>
          </div>
          
          <div className="overflow-x-auto mb-6 rounded-[8px] border border-[#222222]">
            <table className="w-full text-left text-[14px] border-collapse bg-[#0a0a0a]">
              <thead>
                <tr className="border-b border-[#222222] bg-[#141414]">
                  <th className="py-3 px-4 font-medium text-[#ededed]">Key</th>
                  <th className="py-3 px-4 font-medium text-[#ededed]">Type</th>
                  <th className="py-3 px-4 font-medium text-[#ededed]">Required</th>
                  <th className="py-3 px-4 font-medium text-[#ededed]">Description</th>
                </tr>
              </thead>
              <tbody className="text-[#888888] divide-y divide-[#222222]">
                <tr>
                  <td className="py-3 px-4 font-mono text-[13px] text-[#ededed]">project</td>
                  <td className="py-3 px-4">string</td>
                  <td className="py-3 px-4 text-[#ededed]">Yes</td>
                  <td className="py-3 px-4">Name of the dataset project. Used for output paths.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-[13px] text-[#ededed]">target</td>
                  <td className="py-3 px-4">integer</td>
                  <td className="py-3 px-4 text-[#ededed]">Yes</td>
                  <td className="py-3 px-4">Total number of valid dataset items to generate.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-[13px] text-[#ededed]">batch_size</td>
                  <td className="py-3 px-4">integer</td>
                  <td className="py-3 px-4">No (default: 5)</td>
                  <td className="py-3 px-4">Items requested per prompt to the platform.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-[13px] text-[#ededed]">agents</td>
                  <td className="py-3 px-4">integer</td>
                  <td className="py-3 px-4">No (default: 1)</td>
                  <td className="py-3 px-4">Number of parallel headless Chrome instances to spawn.</td>
                </tr>
                 <tr>
                  <td className="py-3 px-4 font-mono text-[13px] text-[#ededed]">platforms</td>
                  <td className="py-3 px-4">list[string]</td>
                  <td className="py-3 px-4 text-[#ededed]">Yes</td>
                  <td className="py-3 px-4">List of target platforms (e.g., <code className="text-[#ededed] font-mono text-[12px] bg-[#141414] px-1 rounded border border-[#222222]">['gemini']</code>).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="cli-reference" className="mb-16 scroll-mt-24">
          <h2 className="text-[24px] font-medium text-[#ededed] mb-4">CLI Reference</h2>
           <div className="bg-[#0a0a0a] border-l-[3px] border-[#ededed] rounded-r-[4px] p-4 mb-6">
            <p className="text-[14px] italic text-[#ededed]">Comprehensive list of core aigen commands.</p>
          </div>

          <h3 className="text-[18px] font-medium text-[#ededed] mt-8 mb-2">aigen run</h3>
          <p className="text-[15px] text-[#888888] mb-2">Starts the generation process based on a YAML config.</p>
          <DocCodeBlock code="Usage: aigen run <config_path> [options]\n\nOptions:\n  --headless        Run browser invisibly (Default)\n  --headed          Show browser UI for debugging\n  --push-to-hf      Upload directly to HuggingFace on completion" />

          <h3 className="text-[18px] font-medium text-[#ededed] mt-8 mb-2">aigen init</h3>
          <p className="text-[15px] text-[#888888] mb-2">Scaffolds a new project directory with a default YAML config.</p>
          <DocCodeBlock code="Usage: aigen init --name <project_name>" />
        </section>

        <section id="troubleshooting" className="mb-16 scroll-mt-24">
          <h2 className="text-[24px] font-medium text-[#ededed] mb-4">Troubleshooting</h2>
          <ul className="space-y-6">
            <li className="bg-[#0a0a0a] border border-[#222222] p-5 rounded-[8px]">
              <strong className="text-[#ededed] font-medium block mb-2">Session expired / Auth Loop</strong>
              <p className="text-[15px] text-[#888888]">Platform cookies expire over time. Re-run <code className="bg-[#141414] px-1.5 py-0.5 border border-[#222222] rounded text-[#ededed] font-mono text-[12px]">aigen auth &lt;platform&gt;</code> to refresh them safely in your keyring.</p>
            </li>
            <li className="bg-[#0a0a0a] border border-[#222222] p-5 rounded-[8px]">
              <strong className="text-[#ededed] font-medium block mb-2">ChromeDriver version mismatch</strong>
              <p className="text-[15px] text-[#888888]">Chrome updates automatically. Run <code className="bg-[#141414] px-1.5 py-0.5 border border-[#222222] rounded text-[#ededed] font-mono text-[12px]">aigen doctor --fix</code> to automatically download the matching driver.</p>
            </li>
            <li className="bg-[#0a0a0a] border border-[#222222] p-5 rounded-[8px]">
              <strong className="text-[#ededed] font-medium block mb-2">High RAM usage</strong>
              <p className="text-[15px] text-[#888888]">Each agent launches a separate Chrome process. If <code className="bg-[#141414] px-1.5 py-0.5 border border-[#222222] rounded text-[#ededed] font-mono text-[12px]">doctor</code> warns about memory, reduce the <code className="bg-[#141414] px-1.5 py-0.5 border border-[#222222] rounded text-[#ededed] font-mono text-[12px]">agents</code> count in your YAML config.</p>
            </li>
          </ul>
        </section>

      </main>

      {/* Right Mini-TOC (Desktop only) */}
      <aside className="hidden lg:block w-[200px] shrink-0 sticky top-24 h-[calc(100vh-120px)] ml-8">
        <h4 className="font-mono text-[11px] tracking-[0.12em] text-[#444444] uppercase mb-4">On this page</h4>
        <ul className="space-y-2">
           {Object.values(sidebarSections).flat().map(item => (
              <li key={`toc-${item.id}`}>
                <a 
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById(item.id);
                    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
                  }}
                  className={`text-[12px] font-mono transition-colors ${activeSection === item.id ? 'text-[#ededed]' : 'text-[#444444] hover:text-[#888888]'}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
        </ul>
      </aside>
    </div>
  );
};

// --- MAIN APP ---
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => { window.scrollTo(0, 0); }, [currentPage]);

  return (
    <>
      <GlobalStyles />
      <ScrollProgress />
      <div className="min-h-screen flex flex-col bg-[#000000]">
        <Nav currentPage={currentPage} setPage={setCurrentPage} />
        
        <main className="flex-1">
          {currentPage === 'home' && (
            <>
              <Hero setPage={setCurrentPage} />
              <TerminalSequence />
              <DataCounters />
              <BentoFeatures />
              <InteractiveYAML />
              <InteractivePlayground />
            </>
          )}
          {currentPage === 'docs' && <DocsPage />}
          {currentPage === 'changelog' && <ChangelogPage />}
        </main>
        
        <Footer />
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);