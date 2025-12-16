"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/lib/use-scroll-animation";

const companies = [
  { name: "Google", logo: "Google" },
  { name: "Slack", logo: "#slack" },
  { name: "Amazon", logo: "amazon" },
  { name: "Walmart", logo: "Walmart" },
  { name: "LinkedIn", logo: "Linked" },
];

export default function Companies() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black">
      <div ref={ref} className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-white text-sm uppercase tracking-wider text-center mb-12 font-medium"
        >
          COMPANY I WORKED WITH
        </motion.h2>
        
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {companies.map((company, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="text-white/80 hover:text-white hover:scale-110 transition-all text-2xl md:text-3xl font-light uppercase tracking-wide cursor-default"
            >
              {company.logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

