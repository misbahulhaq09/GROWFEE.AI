import { motion } from "motion/react";
import { MessageCircle, Phone, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto glass p-12 md:p-20 rounded-[3rem] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-8"
          >
            Let's Grow <span className="text-gradient">Your Business</span>
          </motion.h2>
          
          <div className="flex flex-col items-center gap-4 mb-12">
            <div className="flex items-center gap-3 text-2xl md:text-3xl font-bold text-white/90">
              <Phone className="text-primary" />
              +91 9202988135
            </div>
            <p className="text-white/60">Available for consultation and custom projects.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://wa.me/919202988135"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-gradient-brand font-bold text-lg flex items-center justify-center gap-2 glow-purple hover:scale-105 transition-transform"
            >
              <MessageCircle size={24} />
              Chat on WhatsApp
            </a>
            <button 
              className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white/5 border border-white/10 font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
            >
              <Send size={24} className="text-accent" />
              Send Enquiry
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
