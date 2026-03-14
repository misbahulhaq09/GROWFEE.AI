import { motion } from "motion/react";
import { MessageCircle, DollarSign } from "lucide-react";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="glass p-12 rounded-[2.5rem] relative overflow-hidden glow-purple/10"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
          
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-8">
            <DollarSign className="text-accent" size={32} />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Transparent & Custom Pricing</h2>
          
          <p className="text-xl text-white/80 mb-10 leading-relaxed">
            For pricing details please contact us on WhatsApp so we can understand your business needs.
          </p>
          
          <div className="flex flex-col items-center gap-6">
            <div className="text-2xl font-bold text-gradient">
              📞 +91 9202988135
            </div>
            
            <a 
              href="https://wa.me/919202988135"
              target="_blank"
              rel="noreferrer"
              className="px-10 py-4 rounded-2xl bg-gradient-brand font-bold text-lg flex items-center justify-center gap-2 glow-purple hover:scale-105 transition-transform"
            >
              <MessageCircle size={24} />
              Get a Custom Quote
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
