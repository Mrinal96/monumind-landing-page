import { motion } from 'framer-motion';
import { WifiOff, ShieldCheck, Zap, Globe } from 'lucide-react';

export default function OfflineFirst() {
  return (
    <section className="py-32 px-6 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-serif text-ivory mb-8">
            Intelligence without depending on the cloud.
          </h2>
          <p className="text-xl text-parchment/60 font-light max-w-3xl mx-auto">
            MonuMind processes complex computer vision and semantic retrieval entirely on local hardware, bridging the gap between cutting-edge AI and remote field operations.
          </p>
        </div>

        {/* Visual Pipeline */}
        <div className="flex flex-col md:flex-row items-stretch justify-between mb-24 gap-4">
          {['IMAGE', 'LOCAL VISION', 'LOCAL SEARCH', 'LOCAL DB', 'LOCAL AI'].map((step, i) => (
            <div key={i} className="flex-1 flex flex-col md:flex-row items-center">
              <div className="w-full text-center py-6 px-4 bg-charcoal border border-border text-sm font-mono text-gold tracking-wider">
                {step}
              </div>
              {i < 4 && (
                <div className="hidden md:block w-8 h-px bg-border mx-2" />
              )}
            </div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {[
            { icon: <WifiOff />, title: "Zero Connectivity Dependency", desc: "Designed for archaeological digs and remote tourist locations where internet access is unavailable." },
            { icon: <ShieldCheck />, title: "Privacy-Conscious Architecture", desc: "Your images never leave your device. All inference is performed safely on your local hardware." },
            { icon: <Zap />, title: "Predictable Performance", desc: "No API latency, no rate limits, and no ongoing subscription costs. Inference speed is dictated only by your machine." },
            { icon: <Globe />, title: "Educational Sandbox", desc: "Perfect for institutions requiring local installations without managing complex cloud infrastructure." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6 p-8 border border-border/50 bg-charcoal/30 hover:bg-charcoal/60 transition-colors"
            >
              <div className="text-gold shrink-0">{item.icon}</div>
              <div>
                <h4 className="text-xl font-serif text-ivory mb-3">{item.title}</h4>
                <p className="text-parchment/60 font-light leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
