"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/lib/use-scroll-animation";

const testimonials = [
  {
    content: "Outstanding work on our Next.js application. The performance improvements were remarkable.",
    author: "Client Name",
    role: "CEO, Company Name",
  },
  {
    content: "Hayalsew delivered a scalable solution that exceeded our expectations. Highly recommended!",
    author: "Client Name",
    role: "CTO, Company Name",
  },
];

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div ref={ref} className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-semibold text-white mb-12 font-poppins"
        >
          Testimonials
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bg-white/5 rounded-lg p-8 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all"
            >
              <p className="text-white/80 mb-6 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div>
                <p className="text-white font-semibold">{testimonial.author}</p>
                <p className="text-white/60 text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

