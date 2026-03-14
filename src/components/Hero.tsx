import { motion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
      {/* Background Shapes */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px]"
      />

      <div className="relative z-10 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-8xl font-display font-bold mb-6 tracking-tight">
            <span className="text-gradient">growfee.ai</span>
          </h1>
          <h2 className="text-xl md:text-3xl font-medium text-white/90 mb-8">
            AI-Powered Digital Growth for Businesses
          </h2>
          <p className="text-lg text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
            We help businesses grow online with modern websites, AI automation and social media growth strategies.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="#services"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-brand font-bold text-lg flex items-center justify-center gap-2 glow-purple hover:scale-105 transition-transform"
          >
            Explore Services
            <ArrowRight size={20} />
          </a>
          <a 
            href="https://wa.me/919202988135"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
          >
            <MessageCircle size={20} className="text-accent" />
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>

      {/* Floating 3D-like elements */}
      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[10%] hidden lg:block"
      >
        <div className="w-24 h-24 rounded-2xl glass rotate-12 flex items-center justify-center">
          <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/40" />
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 left-[10%] hidden lg:block"
      >
        <div className="w-20 h-20 rounded-full glass -rotate-12 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/40" />
        </div>
      </motion.div>
    </section>
  );
}
