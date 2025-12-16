"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/lib/use-scroll-animation";

const services = [
  {
    title: "High-Performance Next.js Applications",
    description: "Architecting and building scalable, stable, production-ready applications for startups and SMEs.",
    icon: "⚡",
  },
  {
    title: "Core Web Vitals & Performance Optimization",
    description: "Remediating slow codebases, improving Lighthouse scores, SEO, and conversion rates.",
    icon: "🚀",
  },
  {
    title: "Full-Stack Team Augmentation",
    description: "Senior-level integration into existing teams to elevate code quality and accelerate delivery.",
    icon: "👥",
  },
];

export default function Services() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div ref={ref} className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-semibold text-white mb-12 font-poppins"
        >
          Services
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bg-white/5 rounded-lg p-8 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all cursor-default"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-white/80 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

