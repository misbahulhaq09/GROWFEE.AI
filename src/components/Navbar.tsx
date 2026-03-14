import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-background/50 border-b border-white/5">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-3 group cursor-pointer"
      >
        <div className="relative">
          <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center border border-white/10 overflow-hidden group-hover:scale-105 transition-transform duration-500">
            <span className="text-white font-black text-2xl italic tracking-tighter bg-gradient-brand bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(155,77,255,0.8)]">
              GA
            </span>
          </div>
          <div className="absolute inset-0 rounded-full bg-gradient-brand blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
        </div>
        <span className="text-2xl font-display font-bold tracking-tight bg-white bg-clip-text">growfee.ai</span>
      </motion.div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
        <a href="#services" className="hover:text-white transition-colors">Services</a>
        <a href="#ai-demo" className="hover:text-white transition-colors">AI Demo</a>
        <a href="#demos" className="hover:text-white transition-colors">Demos</a>
        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </div>

      <motion.a
        href="https://wa.me/919202988135"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-all text-sm font-semibold"
      >
        <MessageCircle size={18} className="text-accent" />
        <span>WhatsApp</span>
      </motion.a>
    </nav>
  );
}
