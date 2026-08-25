import { motion } from 'framer-motion';

export default function Differentiators() {
  const comparisons = [
    {
      oldTitle: "Manual ID",
      oldDesc: "Relying on physical plaques, guidebooks, or human memory.",
      newTitle: "AI-Assisted",
      newDesc: "Instant recognition via computer vision and embedding analysis."
    },
    {
      oldTitle: "Scattered Info",
      oldDesc: "Information lives across Wikipedia, blogs, and archives.",
      newTitle: "Structured Knowledge",
      newDesc: "A centralized, unified SQLite database of heritage metadata."
    },
    {
      oldTitle: "Keyword Search",
      oldDesc: "Requires knowing the name of the monument to find it.",
      newTitle: "Semantic Search",
      newDesc: "FAISS vector search finds structures based purely on visual similarity."
    },
    {
      oldTitle: "Cloud-Dependent",
      oldDesc: "Fails in remote areas without stable internet connections.",
      newTitle: "Offline-First",
      newDesc: "Entire pipeline runs locally on device CPU/GPU."
    }
  ];

  return (
    <section className="py-32 px-6 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-xs font-mono text-gold mb-4 uppercase tracking-widest flex items-center justify-center gap-2">
            <span className="w-8 h-px bg-gold" /> Paradigm Shift <span className="w-8 h-px bg-gold" />
          </h2>
          <h3 className="text-4xl font-serif text-ivory">A New Era of Discovery</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-x-24 gap-y-12">
          {comparisons.map((comp, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col relative"
            >
              {/* Connecting graphic */}
              <div className="hidden md:block absolute top-6 left-1/2 w-8 h-px bg-border -translate-x-1/2" />
              <div className="hidden md:block absolute top-4 left-1/2 w-4 h-4 rounded-full border border-border bg-charcoal -translate-x-1/2 flex items-center justify-center text-[8px] text-stone-500">
                VS
              </div>

              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <div className="text-xs font-mono text-stone-500 uppercase tracking-widest border-b border-border/50 pb-2 mb-4">Traditional</div>
                  <h4 className="text-xl font-serif text-stone-400 mb-2">{comp.oldTitle}</h4>
                  <p className="text-sm font-light text-stone-500">{comp.oldDesc}</p>
                </div>
                
                <div className="flex-1 bg-charcoal p-6 border border-gold/10 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gold/5 rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-500" />
                  <div className="text-xs font-mono text-gold uppercase tracking-widest border-b border-gold/20 pb-2 mb-4">MonuMind</div>
                  <h4 className="text-xl font-serif text-ivory mb-2">{comp.newTitle}</h4>
                  <p className="text-sm font-light text-parchment/70">{comp.newDesc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
