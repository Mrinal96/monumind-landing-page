export default function Footer() {
  return (
    <footer className="py-16 px-6 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h2 className="text-2xl font-serif text-ivory mb-2">MONUMIND</h2>
          <p className="text-sm font-mono text-stone-500 uppercase tracking-widest">See the Past. Understand the Heritage. Preserve the Future.</p>
        </div>
        
        <div className="flex gap-8 text-sm font-mono tracking-widest uppercase">
          <a href="#" className="text-parchment/60 hover:text-gold transition-colors">GitHub</a>
          <a href="#" className="text-parchment/60 hover:text-gold transition-colors">Docs</a>
          <a href="#" className="text-parchment/60 hover:text-gold transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
