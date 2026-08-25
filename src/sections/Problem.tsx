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
