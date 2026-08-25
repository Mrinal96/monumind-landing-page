export default function ProjectInfo() {
  return (
    <section className="py-24 px-6 bg-charcoal border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 font-mono text-sm">
          <div>
            <div className="text-stone-500 mb-4 uppercase tracking-widest">Project</div>
            <div className="text-ivory">MonuMind</div>
          </div>
          <div>
            <div className="text-stone-500 mb-4 uppercase tracking-widest">Category</div>
            <div className="text-parchment/70 leading-relaxed">AI / Computer Vision / Cultural Heritage / Digital Preservation</div>
          </div>
          <div>
            <div className="text-stone-500 mb-4 uppercase tracking-widest">Status</div>
            <div className="text-gold">Hackathon Prototype</div>
          </div>
          <div>
            <div className="text-stone-500 mb-4 uppercase tracking-widest">Core Stack</div>
            <div className="text-parchment/70 leading-relaxed">
              Python, FastAPI, YOLO, OpenCLIP, FAISS, SQLite, Ollama, React
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
