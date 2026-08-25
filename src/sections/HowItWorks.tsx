import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const stages = [
  {
    num: "01",
    title: "IMAGE INPUT",
    desc: "A user provides an unconstrained photograph of a monument.",
    detail: "The system accepts live webcam frames or uploaded images, preparing them for offline analysis without any required pre-processing.",
    icon: "📷"
  },
  {
    num: "02",
    title: "VISUAL DETECTION",
    desc: "YOLOv11 isolates structural components.",
    detail: "A specialized YOLOv11 model acts as a region proposer. It rapidly isolates the monument from the background sky, people, and modern artifacts, cropping the image for focused analysis.",
    icon: "🎯"
  },
  {
    num: "03",
    title: "SEMANTIC UNDERSTANDING",
    desc: "OpenCLIP converts visuals to vector embeddings.",
    detail: "OpenCLIP (ViT-B/32) processes the cropped image, projecting it into a high-dimensional vector space. It understands architectural semantics rather than just matching pixels.",
    icon: "🧠"
  },
  {
    num: "04",
    title: "SIMILARITY SEARCH",
    desc: "FAISS searches the local heritage space.",
    detail: "FAISS performs a blazing-fast nearest-neighbor search within the pre-computed local index of heritage structures, identifying the most structurally similar monument.",
    icon: "🔍"
  },
  {
    num: "05",
    title: "HERITAGE INSIGHT",
    desc: "SQLite and Ollama provide context.",
    detail: "SQLite retrieves exact historical coordinates and facts for high-confidence matches. For unknown structures, a local Gemma 3 (Ollama) model analyzes the embedding to deduce architectural style.",
    icon: "🏛️"
  }
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section id="how-it-works" className="py-32 px-6 bg-charcoal border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col items-center text-center">
          <h2 className="text-xs font-mono text-gold mb-4 uppercase tracking-widest flex items-center gap-2">
            <span className="w-8 h-px bg-gold" /> The Pipeline <span className="w-8 h-px bg-gold" />
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif text-ivory">How MonuMind Works</h3>
        </div>

        {/* Visual Connected Pipeline */}
        <div className="relative mb-24 hidden md:block">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2" />
          <motion.div 
            className="absolute top-1/2 left-0 h-[2px] bg-gold -translate-y-1/2 transition-all duration-500 ease-out"
            style={{ width: `${(active / (stages.length - 1)) * 100}%` }}
          />

          <div className="relative flex justify-between">
            {stages.map((stage, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="relative group flex flex-col items-center outline-none"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 relative z-10 ${
                  active === i ? 'bg-gold text-background scale-110 shadow-[0_0_20px_rgba(197,160,89,0.3)]' :
                  active > i ? 'bg-gold/20 text-gold border border-gold/30' :
                  'bg-background border border-border text-stone-500 group-hover:border-gold/50 group-hover:text-gold-muted'
                }`}>
                  <span className="font-mono text-xs">{stage.num}</span>
                </div>
                
                <div className={`absolute top-16 w-32 text-center transition-colors duration-300 ${
                  active === i ? 'text-ivory' : 'text-stone-500'
                }`}>
                  <div className="font-mono text-[10px] tracking-widest">{stage.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Detail View */}
        <div className="relative min-h-[300px] border border-border bg-background/50 p-8 md:p-16 hidden md:flex items-center justify-center overflow-hidden">
          {/* Subtle background number */}
          <div className="absolute -right-8 -bottom-16 text-[200px] font-serif text-charcoal font-bold select-none pointer-events-none">
            {stages[active].num}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl text-center relative z-10"
            >
              <div className="text-4xl mb-6">{stages[active].icon}</div>
              <h4 className="text-3xl font-serif text-ivory mb-6">{stages[active].title}</h4>
              <p className="text-xl text-parchment/80 font-light mb-6">
                {stages[active].desc}
              </p>
              <p className="text-sm text-stone-400 leading-relaxed max-w-2xl mx-auto font-mono">
                {stages[active].detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Mobile List Fallback */}
        <div className="md:hidden space-y-4 mt-8">
          {stages.map((stage, i) => (
             <button
             key={i}
             onClick={() => setActive(i)}
             className={`w-full text-left p-6 border transition-colors ${
               active === i ? 'bg-gold/10 border-gold' : 'bg-background border-border'
             }`}
           >
             <div className="flex gap-4 items-center">
               <div className={`font-mono text-sm ${active === i ? 'text-gold' : 'text-stone-500'}`}>
                 {stage.num}
               </div>
               <div className={`font-serif text-lg ${active === i ? 'text-ivory' : 'text-stone-400'}`}>
                 {stage.title}
               </div>
             </div>
           </button>
          ))}
        </div>
      </div>
    </section>
  );
}
