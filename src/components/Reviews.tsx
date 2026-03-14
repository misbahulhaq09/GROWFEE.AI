import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Rohit Sharma",
    role: "Business Owner",
    content: "Growfee.ai transformed our online presence. The AI automation tools they built for us have saved countless hours of manual work.",
    rating: 5
  },
  {
    id: 2,
    name: "Ankit Verma",
    role: "Restaurant Manager",
    content: "Our Google reviews increased by 40% in just two months thanks to their review boosting strategy. Highly recommended!",
    rating: 5
  },
  {
    id: 3,
    name: "Priya Patel",
    role: "Studio Founder",
    content: "The Instagram handling service is top-notch. Our engagement has never been higher, and the content quality is amazing.",
    rating: 5
  },
  {
    id: 4,
    name: "Saurabh Singh",
    role: "Clinic Director",
    content: "Professional team with deep AI knowledge. They built a custom booking system that integrated perfectly with our workflow.",
    rating: 5
  },
  {
    id: 5,
    name: "Neha Gupta",
    role: "Marketing Head",
    content: "The digital marketing support we received was strategic and result-oriented. They truly care about our business growth.",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            What Businesses <span className="text-gradient">Say About Us</span>
          </motion.h2>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="glass p-8 rounded-3xl w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.5rem)] relative glow-purple/20"
            >
              <Quote className="absolute top-6 right-8 text-white/5" size={64} />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-white/80 mb-6 italic leading-relaxed relative z-10">
                "{review.content}"
              </p>
              <div>
                <h4 className="font-bold text-lg">{review.name}</h4>
                <p className="text-white/40 text-sm">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
