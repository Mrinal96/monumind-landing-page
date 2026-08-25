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
            className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-4 md:p-6 bg-background/90 backdrop-blur-md overflow-y-auto"
          >
            <div className="absolute inset-0" onClick={() => setSelected(null)} />
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="relative max-w-5xl w-full bg-charcoal border border-border flex flex-col md:flex-row overflow-hidden shadow-2xl my-8 md:my-auto"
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
