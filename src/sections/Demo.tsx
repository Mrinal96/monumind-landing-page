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
                  className="w-full h-full flex flex-col md:flex-row overflow-y-auto"
                >
                  <div className="w-full md:w-1/2 relative border-b md:border-b-0 md:border-r border-border p-2 min-h-[200px]">
                    <img src="https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?w=1000" className="w-full h-full object-cover" />
                    <div className="absolute top-[30%] left-[20%] right-[20%] bottom-[30%] border border-gold bg-gold/10 flex items-start p-1">
                      <div className="bg-gold text-background text-[10px] font-mono px-1">STRUCTURE DETECTED</div>
                    </div>
                  </div>
                  
                  <div className="w-full md:w-1/2 bg-background p-6 md:p-8 flex flex-col">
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
