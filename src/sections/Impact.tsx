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
