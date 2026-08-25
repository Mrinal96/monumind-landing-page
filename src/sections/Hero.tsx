import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const item: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/40 via-[#0a0a0c]/80 to-[#0a0a0c] z-10" />
        <img 
          src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=2000" 
          alt="Taj Mahal" 
          className="w-full h-full object-cover opacity-20 mix-blend-luminosity scale-105"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          <motion.div variants={item} className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-12 bg-gold/50" />
            <span className="text-gold tracking-[0.2em] text-xs font-mono font-medium uppercase">AI-Powered Heritage Discovery</span>
            <div className="h-px w-12 bg-gold/50" />
          </motion.div>

          <motion.h1 variants={item} className="text-6xl md:text-8xl font-serif font-medium text-ivory mb-6 leading-[1.1] tracking-tight">
            See the Past.<br />
            <span className="text-stone-400">Understand the Heritage.</span><br />
            Preserve the Future.
          </motion.h1>

          <motion.p variants={item as any} className="text-xl md:text-2xl text-parchment/60 mb-8 max-w-3xl mx-auto font-light leading-relaxed">
            <span className="block text-gold mb-2 font-serif italic text-2xl md:text-3xl">From Pixels to Heritage Intelligence</span>
            MonuMind combines computer vision, multimodal embeddings, vector retrieval, local feature verification and offline RAG to identify heritage structures and explain their architectural and historical significance.
          </motion.p>

          <motion.div variants={item as any} className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#architecture" className="px-8 py-4 bg-ivory hover:bg-parchment text-[#0a0a0c] font-semibold tracking-wide transition-colors flex items-center gap-2 rounded-sm w-full sm:w-auto justify-center">
              Explore Architecture
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Interactive Scanning Visual */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 2 }}
        className="absolute bottom-32 right-12 hidden lg:block w-72 h-48 border border-border/50 bg-charcoal/40 backdrop-blur-md rounded-sm overflow-hidden"
      >
        <img src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-30 grayscale" />
        
        {/* Scanning grid overlay */}
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(var(--color-gold-muted) 1px, transparent 1px), linear-gradient(90deg, var(--color-gold-muted) 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.1 }} />

        {/* Scanning line */}
        <div className="absolute left-0 w-full h-[2px] bg-gold shadow-[0_0_15px_rgba(197,160,89,0.8)] animate-scanline" />
        
        {/* Bounding box */}
        <div className="absolute top-[20%] left-[20%] right-[20%] bottom-[20%] border border-gold/40 flex items-start p-1">
          <div className="bg-gold/80 text-[#0a0a0c] text-[9px] font-mono font-bold px-1 uppercase tracking-widest">YOLOv11: 0.98</div>
        </div>

        {/* Crosshairs */}
        <div className="absolute top-1/2 left-1/2 w-4 h-4 border border-gold/30 -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-0.5 h-0.5 bg-gold -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </motion.div>

      <motion.a 
        href="#problem"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-parchment/40 hover:text-gold transition-colors flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
