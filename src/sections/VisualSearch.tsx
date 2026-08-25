import { motion } from 'framer-motion';

export default function VisualSearch() {
  // Generate random clustered points for the embedding background
  const backgroundPoints = Array.from({ length: 150 }).map(() => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    opacity: Math.random() * 0.3 + 0.1
  }));

  const queryPoint = { x: 50, y: 50 };
  const matches = [
    { x: 55, y: 45, score: '0.98' },
    { x: 42, y: 58, score: '0.86' },
    { x: 60, y: 65, score: '0.74' }
  ];

  return (
    <section className="py-32 px-6 bg-[#0a0a0c] border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        <div className="lg:w-5/12">
          <h2 className="text-xs font-mono text-gold mb-4 uppercase tracking-widest flex items-center gap-2">
            <span className="w-8 h-px bg-gold" /> Semantic Vector Space
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif text-ivory mb-8">AI Visual Search</h3>
          <p className="text-lg text-parchment/70 font-light leading-relaxed mb-8">
            Traditional image search relies on rigid tags. MonuMind's OpenCLIP model projects unconstrained images into a 512-dimensional mathematical space where structural semantics become measurable distances. FAISS instantly finds the nearest structural neighbors.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center bg-gold/5 group-hover:bg-gold/20 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              </div>
              <div className="font-mono text-sm text-stone-300">QUERY IMAGE</div>
            </div>
            <div className="w-px h-6 bg-border ml-4" />
            <div className="flex items-center gap-4 group">
              <div className="w-8 h-8 rounded-full border border-stone-700 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-stone-500" />
              </div>
              <div className="font-mono text-sm text-stone-400">VIT-B/32 EMBEDDING</div>
            </div>
            <div className="w-px h-6 bg-border ml-4" />
            <div className="flex items-center gap-4 group">
              <div className="w-8 h-8 rounded-full border border-emerald-900/50 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
              <div className="font-mono text-sm text-stone-400">FAISS NEAREST NEIGHBOR</div>
            </div>
          </div>
        </div>

        <div className="lg:w-7/12 relative w-full aspect-square md:aspect-[4/3] border border-border bg-background flex items-center justify-center overflow-hidden rounded-sm">
          {/* Conceptual Vector Space */}
          <div className="absolute inset-0 opacity-10" 
               style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, var(--color-stone) 1px, transparent 0)', backgroundSize: '20px 20px' }} />
          
          <div className="relative w-full h-full">
            {/* Background noise points */}
            {backgroundPoints.map((p, i) => (
              <div 
                key={i} 
                className="absolute rounded-full bg-stone-500"
                style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, opacity: p.opacity }}
              />
            ))}

            {/* Scanning radar effect */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 w-[150%] aspect-square rounded-full -translate-x-1/2 -translate-y-1/2 origin-center mix-blend-screen opacity-20 pointer-events-none"
              style={{ background: 'conic-gradient(from 0deg, transparent 70%, var(--color-gold) 100%)' }}
            />

            <svg className="absolute inset-0 w-full h-full">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--color-gold)" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="var(--color-emerald-500)" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              
              {matches.map((m, i) => (
                <motion.line
                  key={i}
                  x1={`${queryPoint.x}%`} y1={`${queryPoint.y}%`}
                  x2={`${m.x}%`} y2={`${m.y}%`}
                  stroke="url(#lineGrad)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ delay: 1 + i * 0.2, duration: 1 }}
                />
              ))}
            </svg>

            {/* Target cluster boundary */}
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 w-64 h-64 border border-gold/20 rounded-full -translate-x-1/2 -translate-y-1/2 bg-gold/5"
            />
            
            {/* Query Point */}
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring" }}
              className="absolute w-3 h-3 bg-gold rounded-full shadow-[0_0_20px_var(--color-gold)] -translate-x-1/2 -translate-y-1/2 z-20"
              style={{ left: `${queryPoint.x}%`, top: `${queryPoint.y}%` }}
            >
              <div className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] font-mono text-gold whitespace-nowrap bg-background px-2 py-0.5 border border-gold/30">
                QUERY [0.42, -0.11, ...]
              </div>
            </motion.div>

            {/* Matches */}
            {matches.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.5 + (i * 0.2) }}
                className="absolute w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2 bg-ivory shadow-[0_0_10px_var(--color-ivory)] z-10"
                style={{ top: `${p.y}%`, left: `${p.x}%` }}
              >
                <div className="absolute top-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-ivory bg-charcoal px-1 border border-border">
                  SIM: {p.score}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
