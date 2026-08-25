const fs = require('fs');
const path = require('path');

const files = {
  'src/components/Navigation.tsx': `
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={\`fixed top-0 w-full z-50 transition-colors duration-500 \${scrolled ? 'bg-background/90 backdrop-blur-md border-b border-border' : 'bg-transparent'}\`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-xl font-serif font-semibold tracking-wide text-ivory">
          MONUMIND
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-parchment/80">
          <a href="#problem" className="hover:text-gold transition-colors">THE PROBLEM</a>
          <a href="#how-it-works" className="hover:text-gold transition-colors">TECHNOLOGY</a>
          <a href="#discovery" className="hover:text-gold transition-colors">DISCOVERY</a>
          <a href="#demo" className="hover:text-gold transition-colors">DEMO</a>
        </div>
        <a href="#demo" className="px-5 py-2.5 bg-gold/10 hover:bg-gold/20 text-gold border border-gold/30 transition-all rounded-sm text-xs font-semibold tracking-widest uppercase">
          Experience Demo
        </a>
      </div>
    </motion.nav>
  );
}
  `,

  'src/sections/Hero.tsx': `
import { motion } from 'framer-motion';
import { ChevronDown, Scan } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background z-10" />
        <img 
          src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=2000" 
          alt="Taj Mahal" 
          className="w-full h-full object-cover opacity-30 mix-blend-luminosity scale-105"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-12 bg-gold/50" />
            <span className="text-gold tracking-[0.2em] text-sm font-medium uppercase">AI-Powered Heritage Discovery</span>
            <div className="h-px w-12 bg-gold/50" />
          </div>

          <h1 className="text-6xl md:text-8xl font-serif font-medium text-ivory mb-6 leading-[1.1] tracking-tight">
            See the Past.<br />
            <span className="text-stone-400">Understand the Heritage.</span><br />
            Preserve the Future.
          </h1>

          <p className="text-xl md:text-2xl text-parchment/70 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            MonuMind transforms monument imagery into intelligent heritage knowledge using computer vision, semantic search, and local AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#how-it-works" className="px-8 py-4 bg-gold hover:bg-gold-muted text-background font-semibold tracking-wide transition-colors flex items-center gap-2 rounded-sm w-full sm:w-auto justify-center">
              Explore the Technology
            </a>
            <a href="#demo" className="px-8 py-4 border border-border hover:border-gold/50 text-ivory font-medium tracking-wide transition-colors w-full sm:w-auto justify-center rounded-sm">
              See How It Works
            </a>
          </div>
        </motion.div>
      </div>

      {/* Interactive Scanning Visual */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 2 }}
        className="absolute bottom-32 right-12 hidden lg:block w-72 h-48 border border-border/50 bg-charcoal/40 backdrop-blur-md rounded-sm overflow-hidden"
      >
        <img src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-50 grayscale" />
        
        {/* Scanning line */}
        <div className="absolute left-0 w-full h-[2px] bg-gold shadow-[0_0_15px_rgba(197,160,89,0.8)] animate-scanline" />
        
        {/* Bounding box */}
        <div className="absolute top-[20%] left-[20%] right-[20%] bottom-[20%] border border-gold/40 flex items-start p-1">
          <div className="bg-gold/80 text-background text-[10px] font-mono font-bold px-1 uppercase">Match: 0.98</div>
        </div>

        {/* Crosshairs */}
        <div className="absolute top-1/2 left-1/2 w-4 h-4 border border-gold/30 -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-0.5 h-0.5 bg-gold -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </motion.div>

      <motion.a 
        href="#problem"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-parchment/40 hover:text-gold transition-colors flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
        <ChevronDown size={20} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
  `,

  'src/sections/Problem.tsx': `
import { motion } from 'framer-motion';

export default function Problem() {
  return (
    <section id="problem" className="py-32 px-6 bg-background relative border-t border-border">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-ivory mb-8 leading-tight">
            Heritage is disappearing faster <br className="hidden md:block"/> than we can document it.
          </h2>
          <div className="h-px w-24 bg-gold/30 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          <div className="space-y-8 text-lg text-parchment/70 font-light leading-relaxed">
            <p>
              Millions of lesser-known monuments around the world lack proper digital documentation. When a field researcher or a tourist encounters an undocumented ruin, visual identification alone cannot bridge the gap to historical context.
            </p>
            <p>
              Furthermore, heritage information is heavily fragmented. Cultural knowledge sits in rigid databases, inaccessible to those standing right in front of the structure.
            </p>
            <p>
              Compounding this issue, many archaeological sites exist in remote locations. Cloud-dependent applications become utterly useless precisely when they are needed most.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 border border-border bg-charcoal/20" />
            <div className="relative p-12 flex flex-col items-center justify-center h-full gap-8">
              <div className="text-center">
                <div className="text-sm font-mono text-stone-400 mb-2 uppercase tracking-widest">Input</div>
                <div className="text-2xl font-serif text-ivory">RAW IMAGE</div>
              </div>
              
              <div className="w-px h-12 bg-gradient-to-b from-stone-600 to-gold/50" />
              
              <div className="text-center">
                <div className="text-sm font-mono text-gold mb-2 uppercase tracking-widest">Processing</div>
                <div className="text-2xl font-serif text-gold">AI UNDERSTANDING</div>
              </div>

              <div className="w-px h-12 bg-gradient-to-b from-gold/50 to-stone-600" />
              
              <div className="text-center">
                <div className="text-sm font-mono text-stone-400 mb-2 uppercase tracking-widest">Output</div>
                <div className="text-2xl font-serif text-ivory">HERITAGE KNOWLEDGE</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
  `,

  'src/sections/Solution.tsx': `
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

export default function Solution() {
  const elements = [
    "Visual Recognition",
    "Semantic Understanding",
    "Similarity Search",
    "Structured Heritage Knowledge",
    "Local AI"
  ];

  return (
    <section className="py-32 px-6 bg-charcoal border-t border-border overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--color-gold)_0%,_transparent_50%)] blur-[100px]" />
      
      <div className="max-w-6xl mx-auto relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif text-ivory mb-16"
        >
          From a photograph to a heritage story.
        </motion.h2>

        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
          {elements.map((el, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 md:gap-8"
            >
              <div className="px-6 py-4 border border-border bg-background text-parchment font-serif text-lg md:text-xl">
                {el}
              </div>
              {i < elements.length - 1 && (
                <Plus className="text-gold/50" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
  `,

  'src/sections/HowItWorks.tsx': `
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const stages = [
  {
    num: "01",
    title: "IMAGE INPUT",
    desc: "A user provides an unconstrained photograph of a monument.",
    detail: "The system accepts live webcam frames or uploaded images, preparing them for offline analysis without any required pre-processing."
  },
  {
    num: "02",
    title: "VISUAL DETECTION",
    desc: "Computer vision identifies relevant structural components.",
    detail: "A specialized YOLOv11 model acts as a region proposer. It rapidly isolates the monument from the background sky, people, and modern artifacts, cropping the image for focused analysis."
  },
  {
    num: "03",
    title: "SEMANTIC UNDERSTANDING",
    desc: "Visual information is converted into a meaningful embedding.",
    detail: "OpenCLIP (ViT-B/32) processes the cropped image, projecting it into a high-dimensional vector space. It understands architectural semantics rather than just matching pixels."
  },
  {
    num: "04",
    title: "SIMILARITY SEARCH",
    desc: "Rapid vector search against the local heritage space.",
    detail: "FAISS performs a blazing-fast nearest-neighbor search within the pre-computed local index of heritage structures, identifying the most structurally similar monument."
  },
  {
    num: "05",
    title: "HERITAGE INSIGHT",
    desc: "Structured metadata and local LLM context generation.",
    detail: "SQLite retrieves exact historical coordinates and facts for high-confidence matches. For unknown structures, a local Gemma 3 (Ollama) model analyzes the embedding to deduce architectural style and origin."
  }
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section id="how-it-works" className="py-32 px-6 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-sm font-mono text-gold mb-4 uppercase tracking-widest">The Pipeline</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-ivory">How MonuMind Works</h3>
        </div>

        <div className="grid lg:grid-cols-12 gap-16">
          {/* Interactive List */}
          <div className="lg:col-span-5 space-y-4">
            {stages.map((stage, i) => (
              <div 
                key={i}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className={\`p-6 cursor-pointer border-l-2 transition-all duration-300 \${
                  active === i ? 'border-gold bg-charcoal' : 'border-border hover:border-gold/30 hover:bg-charcoal/50'
                }\`}
              >
                <div className="flex gap-4 items-baseline">
                  <span className={\`font-mono text-sm \${active === i ? 'text-gold' : 'text-stone-500'}\`}>
                    {stage.num}
                  </span>
                  <div>
                    <h4 className={\`font-serif text-lg mb-2 \${active === i ? 'text-ivory' : 'text-parchment/60'}\`}>
                      {stage.title}
                    </h4>
                    <p className={\`text-sm \${active === i ? 'text-parchment/80' : 'text-parchment/40'}\`}>
                      {stage.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Visual Display */}
          <div className="lg:col-span-7 flex items-center justify-center p-8 border border-border bg-charcoal/20 rounded-sm relative min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="max-w-md text-center"
              >
                <div className="text-gold font-mono text-6xl opacity-20 mb-6">{stages[active].num}</div>
                <h4 className="text-2xl font-serif text-ivory mb-6">{stages[active].title}</h4>
                <p className="text-lg text-parchment/70 font-light leading-relaxed">
                  {stages[active].detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
  `,

  'src/sections/Architecture.tsx': `
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const components = [
  { id: 'image', name: 'IMAGE', desc: 'Raw visual input from camera or file system.', role: 'Data Entry' },
  { id: 'yolo', name: 'YOLOv11', desc: 'Computer vision detection to propose structure bounding boxes.', role: 'Region Proposal' },
  { id: 'clip', name: 'OpenCLIP', desc: 'Semantic visual representation projecting images into a rich vector space.', role: 'Feature Extraction' },
  { id: 'faiss', name: 'FAISS', desc: 'High-speed similarity search across the pre-computed local embedding index.', role: 'Vector Search' },
  { id: 'sqlite', name: 'SQLite', desc: 'Structured local heritage information mapping IDs to historical records.', role: 'Relational Database' },
  { id: 'llm', name: 'Local LLM', desc: 'Ollama + Gemma 3 providing contextual fallback analysis for unknown structures.', role: 'Generative Fallback' },
  { id: 'api', name: 'FastAPI', desc: 'Backend API layer orchestrating the inference pipeline offline.', role: 'Controller' },
  { id: 'ui', name: 'USER INTERFACE', desc: 'React-based interactive frontend for discovery.', role: 'Presentation' }
];

export default function Architecture() {
  const [active, setActive] = useState('clip');

  return (
    <section className="py-32 px-6 bg-charcoal border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-sm font-mono text-gold mb-4 uppercase tracking-widest">System Design</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-ivory">Technology Architecture</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Diagram */}
          <div className="flex flex-col items-center justify-center space-y-2">
            {components.map((comp, i) => (
              <div key={comp.id} className="flex flex-col items-center w-full max-w-xs">
                <button
                  onClick={() => setActive(comp.id)}
                  className={\`w-full py-4 px-6 border transition-all duration-300 font-mono text-sm tracking-widest \${
                    active === comp.id 
                      ? 'bg-gold/10 border-gold text-gold scale-105 shadow-[0_0_20px_rgba(197,160,89,0.15)]' 
                      : 'bg-background border-border text-stone-400 hover:border-gold/50 hover:text-parchment'
                  }\`}
                >
                  {comp.name}
                </button>
                {i < components.length - 1 && (
                  <ArrowDown className="text-stone-600 my-2 h-4 w-4" />
                )}
              </div>
            ))}
          </div>

          {/* Details */}
          <div className="bg-background border border-border p-10 h-full flex flex-col justify-center">
            {components.map(comp => (
              comp.id === active && (
                <motion.div 
                  key={comp.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div className="text-xs font-mono text-gold uppercase tracking-widest pb-4 border-b border-border">
                    {comp.role}
                  </div>
                  <h4 className="text-3xl font-serif text-ivory">{comp.name}</h4>
                  <p className="text-lg text-parchment/70 font-light leading-relaxed">
                    {comp.desc}
                  </p>
                  
                  {/* Mock Input/Output */}
                  <div className="pt-8 grid grid-cols-2 gap-8 text-sm font-mono">
                    <div>
                      <div className="text-stone-500 mb-2">Input</div>
                      <div className="text-ivory">
                        {comp.id === 'clip' ? 'Cropped Tensor' : 
                         comp.id === 'faiss' ? 'Vector Embeddings' : 
                         comp.id === 'yolo' ? 'Image Frame' : 'Structured Data'}
                      </div>
                    </div>
                    <div>
                      <div className="text-stone-500 mb-2">Output</div>
                      <div className="text-ivory">
                         {comp.id === 'clip' ? '512d Vector' : 
                          comp.id === 'faiss' ? 'Top-K Matches' : 
                          comp.id === 'yolo' ? 'Bounding Boxes' : 'JSON Response'}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
  `,

  'src/sections/OfflineFirst.tsx': `
import { motion } from 'framer-motion';
import { WifiOff, ShieldCheck, Zap, Globe } from 'lucide-react';

export default function OfflineFirst() {
  return (
    <section className="py-32 px-6 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-serif text-ivory mb-8">
            Intelligence without depending on the cloud.
          </h2>
          <p className="text-xl text-parchment/60 font-light max-w-3xl mx-auto">
            MonuMind processes complex computer vision and semantic retrieval entirely on local hardware, bridging the gap between cutting-edge AI and remote field operations.
          </p>
        </div>

        {/* Visual Pipeline */}
        <div className="flex flex-col md:flex-row items-stretch justify-between mb-24 gap-4">
          {['IMAGE', 'LOCAL VISION', 'LOCAL SEARCH', 'LOCAL DB', 'LOCAL AI'].map((step, i) => (
            <div key={i} className="flex-1 flex flex-col md:flex-row items-center">
              <div className="w-full text-center py-6 px-4 bg-charcoal border border-border text-sm font-mono text-gold tracking-wider">
                {step}
              </div>
              {i < 4 && (
                <div className="hidden md:block w-8 h-px bg-border mx-2" />
              )}
            </div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {[
            { icon: <WifiOff />, title: "Zero Connectivity Dependency", desc: "Designed for archaeological digs and remote tourist locations where internet access is unavailable." },
            { icon: <ShieldCheck />, title: "Privacy-Conscious Architecture", desc: "Your images never leave your device. All inference is performed safely on your local hardware." },
            { icon: <Zap />, title: "Predictable Performance", desc: "No API latency, no rate limits, and no ongoing subscription costs. Inference speed is dictated only by your machine." },
            { icon: <Globe />, title: "Educational Sandbox", desc: "Perfect for institutions requiring local installations without managing complex cloud infrastructure." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6 p-8 border border-border/50 bg-charcoal/30 hover:bg-charcoal/60 transition-colors"
            >
              <div className="text-gold shrink-0">{item.icon}</div>
              <div>
                <h4 className="text-xl font-serif text-ivory mb-3">{item.title}</h4>
                <p className="text-parchment/60 font-light leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
  `,

  'src/sections/VisualSearch.tsx': `
import { motion } from 'framer-motion';

export default function VisualSearch() {
  return (
    <section className="py-32 px-6 bg-charcoal border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        <div className="lg:w-1/3">
          <h2 className="text-sm font-mono text-gold mb-4 uppercase tracking-widest">Semantic AI</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-ivory mb-8">AI Visual Search</h3>
          <p className="text-lg text-parchment/70 font-light leading-relaxed mb-8">
            Traditional image search relies on rigid tags. MonuMind projects images into a mathematical space where structural and semantic similarities become measurable distances.
          </p>
          <div className="space-y-4 font-mono text-sm text-stone-400">
            <div className="flex items-center gap-4"><div className="w-1.5 h-1.5 rounded-full bg-gold" /> QUERY IMAGE</div>
            <div className="flex items-center gap-4"><div className="w-1.5 h-1.5 rounded-full bg-gold" /> VISUAL EMBEDDING</div>
            <div className="flex items-center gap-4"><div className="w-1.5 h-1.5 rounded-full bg-gold" /> VECTOR SPACE</div>
            <div className="flex items-center gap-4"><div className="w-1.5 h-1.5 rounded-full bg-gold" /> SIMILARITY SEARCH</div>
          </div>
        </div>

        <div className="lg:w-2/3 relative w-full aspect-square md:aspect-video border border-border bg-background flex items-center justify-center overflow-hidden">
          {/* Conceptual Vector Space */}
          <div className="absolute inset-0 opacity-20" 
               style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, var(--color-stone) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          
          <div className="relative w-full h-full">
            {/* Target cluster */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 w-64 h-64 border border-gold/10 rounded-full -translate-x-1/2 -translate-y-1/2"
            />
            
            {/* Query Point */}
            <motion.div 
              initial={{ scale: 0, x: -100, y: 100 }}
              whileInView={{ scale: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, type: "spring" }}
              className="absolute top-1/2 left-1/2 w-4 h-4 bg-gold rounded-full shadow-[0_0_20px_var(--color-gold)] -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <div className="absolute top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-gold whitespace-nowrap">QUERY (ViT-B/32)</div>
            </motion.div>

            {/* Candidates */}
            {[
              { x: 30, y: -40, score: '0.94', match: true },
              { x: -50, y: 20, score: '0.88', match: true },
              { x: 20, y: 60, score: '0.82', match: false },
              { x: -120, y: -80, score: '0.41', match: false },
              { x: 140, y: 40, score: '0.33', match: false }
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 + (i * 0.2) }}
                className={\`absolute w-3 h-3 rounded-full -translate-x-1/2 -translate-y-1/2 \${p.match ? 'bg-ivory' : 'bg-stone-600'}\`}
                style={{ top: \`calc(50% + \${p.y}px)\`, left: \`calc(50% + \${p.x}px)\` }}
              >
                <div className="absolute top-4 left-1/2 -translate-x-1/2 text-[9px] font-mono text-stone-400">{p.score}</div>
                {p.match && (
                  <motion.svg 
                    initial={{ pathLength: 0 }} 
                    whileInView={{ pathLength: 1 }} 
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute top-1.5 left-1.5 w-full h-full overflow-visible -z-10 pointer-events-none" 
                    style={{ stroke: 'var(--color-gold)', strokeWidth: 1, opacity: 0.3 }}
                  >
                    <line x1="0" y1="0" x2={-p.x} y2={-p.y} />
                  </motion.svg>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
  `,

  'src/sections/Discovery.tsx': `
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';

const gallery = [
  { id: 1, name: "Taj Mahal", location: "Agra, India", img: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800", desc: "An ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. Commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal." },
  { id: 2, name: "Gateway of India", location: "Mumbai, India", img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800", desc: "An arch-monument built in the early 20th century in the city of Mumbai. It was erected to commemorate the landing of King-Emperor George V, the first British monarch to visit India, in December 1911." },
  { id: 3, name: "Hampi Chariot", location: "Karnataka, India", img: "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?w=800", desc: "The iconic stone chariot located in the Vittala Temple complex in Hampi. It is actually a shrine dedicated to Garuda, built by King Krishnadevaraya of the Vijayanagara Empire." }
];

export default function Discovery() {
  const [selected, setSelected] = useState<any>(null);

  return (
    <section id="discovery" className="py-32 px-6 bg-background border-t border-border relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-sm font-mono text-gold mb-4 uppercase tracking-widest">Database</h2>
            <h3 className="text-4xl font-serif text-ivory">Monument Discovery</h3>
          </div>
          <div className="hidden md:block text-stone-500 font-mono text-sm uppercase">Interactive Archive</div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {gallery.map((item) => (
            <motion.div 
              key={item.id}
              whileHover={{ y: -5 }}
              onClick={() => setSelected(item)}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden bg-charcoal mb-6 relative">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent opacity-60" />
                
                <div className="absolute top-4 right-4 bg-background/80 backdrop-blur border border-border p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Search size={16} className="text-gold" />
                </div>
              </div>
              <h4 className="text-xl font-serif text-ivory mb-1">{item.name}</h4>
              <p className="text-sm font-mono text-stone-500 uppercase">{item.location}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background/90 backdrop-blur-md"
          >
            <div className="absolute inset-0" onClick={() => setSelected(null)} />
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="relative max-w-5xl w-full bg-charcoal border border-border flex flex-col md:flex-row overflow-hidden shadow-2xl"
            >
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 z-10 p-2 bg-background border border-border hover:text-gold transition-colors">
                <X size={20} />
              </button>

              <div className="md:w-1/2 aspect-square md:aspect-auto">
                <img src={selected.img} className="w-full h-full object-cover" />
              </div>
              
              <div className="md:w-1/2 p-12 flex flex-col justify-center">
                <div className="text-xs font-mono text-gold mb-6 uppercase tracking-widest border-b border-border/50 pb-4 inline-block">Database Record #{selected.id.toString().padStart(4, '0')}</div>
                <h3 className="text-4xl font-serif text-ivory mb-2">{selected.name}</h3>
                <p className="text-sm font-mono text-stone-400 uppercase mb-8">{selected.location}</p>
                <p className="text-lg text-parchment/70 font-light leading-relaxed mb-8">
                  {selected.desc}
                </p>
                
                <div className="mt-auto grid grid-cols-2 gap-6 p-6 bg-background border border-border/50">
                  <div>
                    <div className="text-[10px] font-mono text-stone-500 uppercase">Confidence</div>
                    <div className="text-ivory font-mono mt-1">99.8%</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-stone-500 uppercase">Embedding</div>
                    <div className="text-ivory font-mono mt-1">ViT-B/32</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
  `,

  'src/sections/Demo.tsx': `
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Loader2, CheckCircle2 } from 'lucide-react';

export default function Demo() {
  const [step, setStep] = useState(0); // 0: upload, 1: scanning, 2: result

  const simulateAnalysis = () => {
    if (step !== 0) return;
    setStep(1);
    setTimeout(() => setStep(2), 3000);
  };

  const reset = () => setStep(0);

  return (
    <section id="demo" className="py-32 px-6 bg-charcoal border-t border-border">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono text-gold mb-4 uppercase tracking-widest">Experience MonuMind</h2>
          <h3 className="text-4xl font-serif text-ivory">Frontend Demonstration</h3>
          <p className="text-stone-500 text-sm mt-4 uppercase tracking-wider">Simulated Inference Flow</p>
        </div>

        <div className="border border-border bg-background p-2">
          <div className="aspect-[16/10] relative border border-dashed border-border/50 bg-charcoal overflow-hidden flex flex-col items-center justify-center">
            
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div 
                  key="upload"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="text-center p-8"
                >
                  <button onClick={simulateAnalysis} className="w-24 h-24 rounded-full border border-gold/30 flex items-center justify-center mx-auto mb-6 hover:bg-gold/5 transition-colors text-gold">
                    <Upload size={32} />
                  </button>
                  <div className="text-xl font-serif text-ivory mb-2">Upload Monument Image</div>
                  <div className="text-sm text-stone-500 font-mono">Simulate local analysis pipeline</div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div 
                  key="scanning"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="w-full h-full relative"
                >
                  <img src="https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?w=1000" className="w-full h-full object-cover opacity-30 grayscale" />
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                    <Loader2 className="w-12 h-12 text-gold animate-spin mb-4" />
                    <div className="font-mono text-gold tracking-widest uppercase">Executing Local Inference...</div>
                    <div className="mt-8 space-y-2 text-xs font-mono text-stone-400">
                      <div className="flex justify-between w-64"><span className="animate-pulse">YOLOv11 Detection</span> <span>...</span></div>
                      <div className="flex justify-between w-64"><span className="animate-pulse" style={{animationDelay: '0.5s'}}>ViT-B/32 Embedding</span> <span>...</span></div>
                      <div className="flex justify-between w-64"><span className="animate-pulse" style={{animationDelay: '1s'}}>FAISS Vector Search</span> <span>...</span></div>
                    </div>
                  </div>
                  
                  {/* Scan line */}
                  <div className="absolute left-0 w-full h-1 bg-gold animate-scanline z-10 opacity-50" />
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="w-full h-full flex"
                >
                  <div className="w-1/2 relative border-r border-border p-2">
                    <img src="https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?w=1000" className="w-full h-full object-cover" />
                    <div className="absolute top-[30%] left-[20%] right-[20%] bottom-[30%] border border-gold bg-gold/10 flex items-start p-1">
                      <div className="bg-gold text-background text-[10px] font-mono px-1">STRUCTURE DETECTED</div>
                    </div>
                  </div>
                  
                  <div className="w-1/2 bg-background p-8 flex flex-col">
                    <div className="flex items-center gap-2 text-emerald-500 mb-6">
                      <CheckCircle2 size={16} />
                      <span className="text-xs font-mono tracking-wider">HERITAGE MATCH FOUND</span>
                    </div>
                    
                    <h4 className="text-3xl font-serif text-ivory mb-2">Hampi Chariot</h4>
                    <div className="text-stone-400 font-mono text-xs uppercase mb-8">Karnataka, India</div>
                    
                    <p className="text-sm text-parchment/60 leading-relaxed mb-auto">
                      The iconic stone chariot located in the Vittala Temple complex in Hampi. Built by King Krishnadevaraya of the Vijayanagara Empire.
                    </p>

                    <button onClick={reset} className="mt-8 text-xs font-mono text-gold border border-gold/30 py-3 hover:bg-gold/10 transition-colors uppercase tracking-widest w-full">
                      Reset Demo
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
  `,

  'src/sections/Impact.tsx': `
import { motion } from 'framer-motion';

export default function Impact() {
  const impacts = [
    { title: "Digital Preservation", desc: "Creating immutable digital records of physical structures before they degrade." },
    { title: "Educational Access", desc: "Empowering students to independently identify and learn about local history." },
    { title: "Tourism Discovery", desc: "Allowing explorers to bypass rigid guidebooks and discover meaning organically." },
    { title: "Field Research", desc: "Providing archaeologists offline tools to cross-reference newly uncovered structures." }
  ];

  return (
    <section className="py-32 px-6 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif text-ivory mb-16 text-center">Impact & Application</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {impacts.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-charcoal border border-border"
            >
              <div className="text-gold font-mono mb-4 text-xs tracking-widest">0{i+1}</div>
              <h4 className="text-xl font-serif text-ivory mb-4">{item.title}</h4>
              <p className="text-sm text-parchment/60 font-light leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
  `,

  'src/sections/Differentiators.tsx': `
import { motion } from 'framer-motion';

export default function Differentiators() {
  const comparisons = [
    ["Manual identification", "AI-assisted identification"],
    ["Scattered information", "Structured heritage knowledge"],
    ["Basic image search", "Semantic visual search"],
    ["Cloud-dependent workflows", "Offline-first architecture"],
    ["Static archive", "Interactive discovery"]
  ];

  return (
    <section className="py-32 px-6 bg-charcoal border-t border-border">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-serif text-ivory">A New Paradigm</h2>
        </div>

        <div className="space-y-6">
          <div className="flex justify-between text-xs font-mono text-stone-500 uppercase tracking-widest px-8 pb-4 border-b border-border/50">
            <div className="w-5/12 text-right">Traditional Approach</div>
            <div className="w-2/12"></div>
            <div className="w-5/12 text-left text-gold">MonuMind</div>
          </div>
          
          {comparisons.map(([oldWay, newWay], i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex justify-between items-center px-8 py-4 bg-background border border-border"
            >
              <div className="w-5/12 text-right text-stone-400 font-light">{oldWay}</div>
              <div className="w-2/12 flex justify-center text-border text-lg">→</div>
              <div className="w-5/12 text-left text-ivory font-serif text-lg">{newWay}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
  `,

  'src/sections/Roadmap.tsx': `
export default function Roadmap() {
  const phases = [
    { num: "01", title: "Visual monument identification", status: "implemented" },
    { num: "02", title: "Expanded heritage knowledge base", status: "future" },
    { num: "03", title: "Multilingual heritage discovery", status: "future" },
    { num: "04", title: "Voice-based interaction", status: "future" },
    { num: "05", title: "Mobile/offline field documentation", status: "future" },
    { num: "06", title: "Community-assisted preservation", status: "future" }
  ];

  return (
    <section className="py-32 px-6 bg-background border-t border-border">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-serif text-ivory mb-16">Future Roadmap</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {phases.map((phase) => (
            <div key={phase.num} className="flex gap-6 p-6 border-b border-border">
              <div className="text-gold font-mono text-sm pt-1">{phase.num}</div>
              <div>
                <h4 className="text-xl font-serif text-ivory mb-2">{phase.title}</h4>
                <div className={\`text-[10px] font-mono uppercase tracking-widest \${phase.status === 'implemented' ? 'text-emerald-500' : 'text-stone-500'}\`}>
                  {phase.status === 'implemented' ? 'Current Capability' : 'Future Development'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
  `,

  'src/sections/ProjectInfo.tsx': `
export default function ProjectInfo() {
  return (
    <section className="py-24 px-6 bg-charcoal border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 font-mono text-sm">
          <div>
            <div className="text-stone-500 mb-4 uppercase tracking-widest">Project</div>
            <div className="text-ivory">MonuMind</div>
          </div>
          <div>
            <div className="text-stone-500 mb-4 uppercase tracking-widest">Category</div>
            <div className="text-parchment/70 leading-relaxed">AI / Computer Vision / Cultural Heritage / Digital Preservation</div>
          </div>
          <div>
            <div className="text-stone-500 mb-4 uppercase tracking-widest">Status</div>
            <div className="text-gold">Hackathon Prototype</div>
          </div>
          <div>
            <div className="text-stone-500 mb-4 uppercase tracking-widest">Core Stack</div>
            <div className="text-parchment/70 leading-relaxed">
              Python, FastAPI, YOLO, OpenCLIP, FAISS, SQLite, Ollama, React
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
  `,

  'src/sections/Footer.tsx': `
export default function Footer() {
  return (
    <footer className="py-16 px-6 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h2 className="text-2xl font-serif text-ivory mb-2">MONUMIND</h2>
          <p className="text-sm font-mono text-stone-500 uppercase tracking-widest">See the Past. Understand the Heritage. Preserve the Future.</p>
        </div>
        
        <div className="flex gap-8 text-sm font-mono tracking-widest uppercase">
          <a href="#" className="text-parchment/60 hover:text-gold transition-colors">GitHub</a>
          <a href="#" className="text-parchment/60 hover:text-gold transition-colors">Docs</a>
          <a href="#" className="text-parchment/60 hover:text-gold transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
  `
};

Object.entries(files).forEach(([filepath, content]) => {
  const fullPath = path.join(__dirname, filepath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\\n');
});
console.log("Files generated.");
