export default function Roadmap() {
  const phases = [
    { 
      num: "V1", 
      title: "Laptop Prototype", 
      status: "completed",
      tech: ["OpenCV", "MobileCLIP", "FAISS", "SQLite", "FastAPI", "React/Vite"],
      desc: "Initial proof of concept demonstrating offline visual retrieval and metadata rendering on standard consumer hardware."
    },
    { 
      num: "V2", 
      title: "Advanced AI Pipeline", 
      status: "current",
      tech: ["YOLO", "GroundingDINO", "MobileSAM", "SuperPoint", "LightGlue"],
      desc: "Integration of robust detection, segmentation, and local feature verification to handle cluttered scenes and complex structures."
    },
    { 
      num: "V3", 
      title: "Embedded Heritage Robot", 
      status: "future",
      tech: ["Raspberry Pi 5", "Touchscreen", "Speech", "Robot hardware"],
      desc: "Full hardware deployment integrating touchscreen UI, Piper TTS, Whisper STT, and conversation memory into an edge-computing robotic platform."
    }
  ];

  return (
    <section className="py-32 px-6 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-xs font-mono text-gold mb-4 uppercase tracking-widest flex items-center justify-center gap-2">
            <span className="w-8 h-px bg-gold" /> Future Outlook <span className="w-8 h-px bg-gold" />
          </h2>
          <h3 className="text-4xl font-serif text-ivory">Development Roadmap</h3>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {phases.map((phase) => (
            <div key={phase.num} className={`flex flex-col p-8 border ${phase.status === 'current' ? 'border-gold bg-gold/5 shadow-[0_0_20px_rgba(197,160,89,0.05)]' : 'border-border bg-charcoal/30'}`}>
              <div className="flex justify-between items-center mb-8 border-b border-border/50 pb-4">
                <div className={`text-2xl font-mono ${phase.status === 'current' ? 'text-gold' : 'text-stone-500'}`}>{phase.num}</div>
                <div className={`text-[9px] font-mono uppercase tracking-widest px-2 py-1 border rounded-sm ${
                  phase.status === 'completed' ? 'border-emerald-900 text-emerald-500 bg-emerald-900/20' : 
                  phase.status === 'current' ? 'border-gold text-gold bg-gold/10' : 
                  'border-stone-700 text-stone-500'
                }`}>
                  {phase.status === 'completed' ? 'Implemented' : phase.status === 'current' ? 'Active Development' : 'Future Milestone'}
                </div>
              </div>
              
              <h4 className="text-2xl font-serif text-ivory mb-4">{phase.title}</h4>
              <p className="text-sm font-light text-parchment/60 leading-relaxed mb-8 flex-1">
                {phase.desc}
              </p>
              
              <div>
                <div className="text-[10px] font-mono text-stone-500 uppercase tracking-widest mb-3">Key Technologies</div>
                <div className="flex flex-wrap gap-2">
                  {phase.tech.map(t => (
                    <span key={t} className="px-2 py-1 bg-background border border-border text-xs font-mono text-stone-400 rounded-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
