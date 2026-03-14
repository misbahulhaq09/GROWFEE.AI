import { motion } from "motion/react";
import { MessageCircle, Code, Bot, Star, Instagram, Users, TrendingUp, CheckCircle2 } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Website & Web App Development",
    description: "We build modern and responsive websites and custom web apps for all types of businesses.",
    icon: <Code className="text-primary" size={32} />,
    includes: [
      "Business websites",
      "Custom web apps",
      "Landing pages",
      "Booking and appointment systems",
      "Mobile responsive design",
      "WhatsApp chat integration",
      "AI features integration"
    ]
  },
  {
    id: 2,
    title: "AI Automation",
    description: "We create AI-powered automation tools to simplify business operations.",
    icon: <Bot className="text-secondary" size={32} />,
    includes: [
      "AI chatbots",
      "WhatsApp automation",
      "AI customer support",
      "Appointment automation",
      "Workflow automation",
      "Lead capture systems"
    ]
  },
  {
    id: 3,
    title: "Google Review Boosting",
    description: "We help businesses increase their Google reviews and online reputation.",
    icon: <Star className="text-accent" size={32} />,
    includes: [
      "Review growth strategy",
      "QR review system",
      "Review request automation",
      "Google Business profile optimization",
      "Reputation management tips"
    ]
  },
  {
    id: 4,
    title: "Instagram Page Handling",
    description: "We manage and grow Instagram pages for businesses.",
    icon: <Instagram className="text-primary" size={32} />,
    includes: [
      "Page setup",
      "Content posting",
      "Reels strategy",
      "Hashtag strategy",
      "Engagement growth",
      "Audience building"
    ]
  },
  {
    id: 5,
    title: "Instagram Collaboration",
    description: "We help businesses collaborate with influencers and local pages.",
    icon: <Users className="text-secondary" size={32} />,
    includes: [
      "Influencer collaborations",
      "Local page promotions",
      "Cross promotion strategies",
      "Brand partnerships"
    ]
  },
  {
    id: 6,
    title: "Digital Marketing Support",
    description: "We provide digital marketing strategies to help businesses grow online.",
    icon: <TrendingUp className="text-accent" size={32} />,
    includes: [
      "Lead generation strategy",
      "Basic SEO setup",
      "Online presence optimization",
      "Marketing consultation",
      "Business growth planning"
    ]
  }
];

export default function Services() {
  const handleWhatsApp = (serviceName: string) => {
    const message = encodeURIComponent(`Hello, I want to know more about ${serviceName} service from growfee.ai.`);
    window.open(`https://wa.me/919202988135?text=${message}`, '_blank');
  };

  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display font-bold mb-4"
        >
          Our <span className="text-gradient">Services</span>
        </motion.h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Tailored digital solutions to accelerate your business growth in the AI era.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            whileHover={{ y: -10, rotateX: 2, rotateY: 2 }}
            className="glass p-8 rounded-3xl flex flex-col h-full group"
          >
            <div className="mb-6 w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              {service.icon}
            </div>
            <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
            <p className="text-white/60 mb-6 text-sm leading-relaxed">
              {service.description}
            </p>
            
            <ul className="space-y-3 mb-8 flex-grow">
              {service.includes.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-white/80">
                  <CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleWhatsApp(service.title)}
              className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-brand hover:border-transparent transition-all duration-300 font-bold flex items-center justify-center gap-2 group-hover:glow-purple"
            >
              <MessageCircle size={20} />
              Enquire on WhatsApp
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
