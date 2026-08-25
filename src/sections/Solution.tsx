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
