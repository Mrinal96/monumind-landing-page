import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`fixed top-0 w-full z-50 transition-colors duration-500 ${scrolled ? 'bg-background/90 backdrop-blur-md border-b border-border' : 'bg-transparent'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-xl font-serif font-semibold tracking-wide text-ivory">
          MONUMIND
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-parchment/80">
          <a href="#problem" className="hover:text-gold transition-colors">THE PROBLEM</a>
          <a href="#how-it-works" className="hover:text-gold transition-colors">TECHNOLOGY</a>
          <a href="#discovery" className="hover:text-gold transition-colors">DISCOVERY</a>
          <a href="#demo" className="hover:text-gold transition-colors">DEMO</a>
        </div>
        <a href="#demo" className="px-5 py-2.5 bg-gold/10 hover:bg-gold/20 text-gold border border-gold/30 transition-all rounded-sm text-xs font-semibold tracking-widest uppercase">
          Experience Demo
        </a>
      </div>
    </motion.nav>
  );
}
