import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ComponentData = {
  id: string;
  name: string;
  role: string;
  desc: string;
  models: string[];
};

type GroupData = {
  id: string;
  num: string;
  title: string;
  components: ComponentData[];
};

const architectureGroups: GroupData[] = [
  {
    id: 'perception',
    num: '01',
    title: 'PERCEPTION',
    components: [
      { id: 'camera', name: 'Live Acquisition', role: 'Camera', desc: 'Laptop webcam / Raspberry Pi camera captures live frames.', models: ['Hardware Camera'] },
      { id: 'preprocessing', name: 'Preprocessing', role: 'OpenCV', desc: 'Applies CLAHE, denoising, deblurring, white balance, and quality checks.', models: ['OpenCV'] },
      { id: 'multiframe', name: 'Multi-Frame', role: 'Evidence Combination', desc: 'Captures 3-5 frames from different viewing angles to combine visual evidence.', models: ['Buffer Logic'] },
    ]
  },
  {
    id: 'understanding',
    num: '02',
    title: 'UNDERSTANDING',
    components: [
      { id: 'detection', name: 'Detection', role: 'Object Isolation', desc: 'Detects monuments in cluttered scenes using language-guided object detection.', models: ['YOLOv11 Nano', 'GroundingDINO'] },
      { id: 'segmentation', name: 'Segmentation', role: 'Mask Generation', desc: 'Segments the monument from the background to produce a clean mask.', models: ['MobileSAM'] },
      { id: 'arch_class', name: 'Architectural Analysis', role: 'Feature Classification', desc: 'Identifies architectural components like domes, arches, gopurams, pillars, shikharas, and minarets.', models: ['Classification Head'] },
    ]
  },
  {
    id: 'retrieval',
    num: '03',
    title: 'VISUAL RETRIEVAL',
    components: [
      { id: 'embeddings', name: 'Embeddings', role: 'Visual Representation', desc: 'Generates complementary visual embeddings for robust monument retrieval.', models: ['DINOv2', 'SigLIP2', 'NetVLAD'] },
      { id: 'pca', name: 'Dimensionality Reduction', role: 'PCA + L2', desc: 'Compresses and normalizes embeddings to prepare vectors for efficient similarity search.', models: ['Scikit-Learn'] },
      { id: 'faiss', name: 'Vector Search', role: 'FAISS', desc: 'Vector similarity search retrieving Top-20 candidate monuments (retrieval, not a fixed closed-set classifier).', models: ['FAISS'] },
    ]
  },
  {
    id: 'verification',
    num: '04',
    title: 'VERIFICATION',
    components: [
      { id: 'feature_match', name: 'Feature Matching', role: 'SuperPoint + LightGlue', desc: 'Local feature extraction and matching to verify visually similar candidate structures.', models: ['SuperPoint', 'LightGlue'] },
      { id: 'confidence', name: 'Confidence Estimation', role: 'Threshold Logic', desc: 'Determines whether recognition is reliable. If insufficient, requests another image or additional view.', models: ['Heuristics'] },
    ]
  },
  {
    id: 'knowledge',
    num: '05',
    title: 'KNOWLEDGE INTELLIGENCE',
    components: [
      { id: 'offline_db', name: 'Offline Knowledge', role: 'SQLite', desc: 'Retrieves monument history, architecture information, and metadata from offline datasets.', models: ['SQLite'] },
      { id: 'rag', name: 'Generation & RAG', role: 'Qwen2.5-3B', desc: 'Retrieves relevant monument info to generate natural-language explanations grounded in retrieved knowledge offline.', models: ['Qwen2.5-3B', 'RAG'] },
    ]
  },
  {
    id: 'interaction',
    num: '06',
    title: 'HUMAN INTERACTION',
    components: [
      { id: 'memory', name: 'Conversation Memory', role: 'Context', desc: 'Stores previous interactions to provide contextual, stateful conversations.', models: ['SQLite'] },
      { id: 'voice', name: 'Offline Voice', role: 'TTS & STT', desc: 'Handles text-to-speech and offline speech-to-text for seamless voice interaction.', models: ['Piper TTS', 'Whisper.cpp'] },
      { id: 'ui', name: 'Touchscreen UI', role: 'Display', desc: 'Interactive display of live camera, identification, confidence, history, gallery, and swipeable pages.', models: ['React/Vite'] },
    ]
  }
];

export default function Architecture() {
  const [activeComponent, setActiveComponent] = useState<ComponentData | null>(null);

  // Auto-cycle through components for the animated flow
  useEffect(() => {
    if (activeComponent) return; // Stop auto-cycle if user interacts
    
    let currentIndex = 0;
    const allComps = architectureGroups.flatMap(g => g.components);
    
    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % allComps.length;
      // We don't force setActiveComponent here so it's not annoying, 
      // but we could animate a data packet along the path.
    }, 2000);
    return () => clearInterval(interval);
  }, [activeComponent]);

  return (
    <section id="architecture" className="py-32 px-6 bg-[#050505] border-t border-border relative overflow-hidden">
      {/* Premium dark robotic background */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, var(--color-stone) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="mb-20">
          <h2 className="text-xs font-mono text-gold mb-4 uppercase tracking-widest flex items-center gap-2">
            <span className="w-8 h-px bg-gold" /> Inside MonuMind
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif text-ivory max-w-3xl">A multi-stage edge AI pipeline for heritage structure recognition.</h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 relative">
          
          {/* Main Pipeline Grid */}
          <div className="lg:w-2/3 flex flex-col gap-12 relative">
            
            {/* Animated primary data flow line */}
            <div className="hidden lg:block absolute left-8 top-8 bottom-8 w-px bg-border z-0">
              <motion.div 
                className="w-px h-32 bg-gradient-to-b from-transparent via-gold to-transparent"
                animate={{ y: [0, 1000] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </div>

            {architectureGroups.map((group) => (
              <div key={group.id} className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="font-mono text-gold text-sm tracking-widest">{group.num}</div>
                  <div className="h-px flex-1 bg-border/50" />
                  <div className="font-mono text-stone-500 text-xs tracking-widest uppercase">{group.title}</div>
                </div>
                
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 ml-0 lg:ml-12">
                  {group.components.map((comp) => (
                    <div 
                      key={comp.id}
                      onMouseEnter={() => setActiveComponent(comp)}
                      onClick={() => setActiveComponent(comp)}
                      className={`cursor-pointer p-4 border transition-all duration-300 backdrop-blur-sm relative overflow-hidden group ${
                        activeComponent?.id === comp.id 
                          ? 'bg-gold/10 border-gold shadow-[0_0_15px_rgba(197,160,89,0.15)]' 
                          : 'bg-charcoal/40 border-border hover:border-gold/50'
                      }`}
                    >
                      {/* Hover glow effect */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-gold/5 to-transparent pointer-events-none" />
                      
                      <div className="font-mono text-[10px] text-stone-400 mb-1 uppercase tracking-widest truncate">{comp.role}</div>
                      <div className={`font-serif text-sm transition-colors ${activeComponent?.id === comp.id ? 'text-gold' : 'text-ivory'}`}>
                        {comp.name}
                      </div>
                      
                      {/* Model tags preview */}
                      <div className="mt-3 flex flex-wrap gap-1">
                        {comp.models.map(m => (
                          <span key={m} className="px-1.5 py-0.5 bg-background border border-border text-[9px] font-mono text-stone-500 rounded-sm">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Inspector Panel */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit">
            <div className="border border-border bg-charcoal/80 backdrop-blur-md p-8 min-h-[400px] flex flex-col relative overflow-hidden">
              {/* Grid overlay */}
              <div className="absolute inset-0 opacity-5 pointer-events-none" 
                   style={{ backgroundImage: 'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
              
              <AnimatePresence mode="wait">
                {activeComponent ? (
                  <motion.div 
                    key={activeComponent.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-10 flex flex-col h-full"
                  >
                    <div className="text-[10px] font-mono text-gold mb-2 uppercase tracking-widest">{activeComponent.role}</div>
                    <h4 className="text-3xl font-serif text-ivory mb-6">{activeComponent.name}</h4>
                    
                    <div className="mb-8">
                      <div className="text-xs font-mono text-stone-500 uppercase tracking-widest mb-3 border-b border-border/50 pb-2">Technologies Used</div>
                      <div className="flex flex-wrap gap-2">
                        {activeComponent.models.map(model => (
                          <span key={model} className="px-2 py-1 bg-gold/10 border border-gold/30 text-gold text-xs font-mono rounded-sm">
                            {model}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="text-sm font-light text-parchment/80 leading-relaxed">
                      {activeComponent.desc}
                    </div>
                    
                    {/* Visual simulated metrics */}
                    <div className="mt-auto pt-8 grid grid-cols-2 gap-4">
                      <div className="border border-border/50 bg-background/50 p-3">
                        <div className="text-[9px] font-mono text-stone-500 uppercase mb-1">Execution Env</div>
                        <div className="text-xs text-ivory font-mono">Edge / Local</div>
                      </div>
                      <div className="border border-border/50 bg-background/50 p-3">
                        <div className="text-[9px] font-mono text-stone-500 uppercase mb-1">Network</div>
                        <div className="text-xs text-emerald-500 font-mono">0 Bytes</div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center opacity-50 relative z-10 my-auto py-20">
                    <div className="w-16 h-16 border border-dashed border-stone-500 rounded-full flex items-center justify-center mb-4">
                      <div className="w-2 h-2 bg-stone-500 rounded-full animate-ping" />
                    </div>
                    <div className="font-mono text-sm uppercase tracking-widest text-stone-400">
                      Hover components to inspect<br />architecture details
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
