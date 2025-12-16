"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/lib/use-scroll-animation";

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div ref={ref} className="container mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-white text-3xl sm:text-4xl font-semibold mb-8 font-poppins"
        >
          About Me
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6 text-white/90 leading-relaxed"
        >
          <p className="text-lg">
            I'm <strong className="text-white">Hayalsew Asrat, Alemu</strong>, an{" "}
            <strong className="text-white">Elite Full-Stack Developer</strong> with more than 1 year of real-world project experience, specializing in{" "}
            <strong className="text-white">Next.js Performance Engineering</strong>. My journey began with a passion for understanding how high-performance applications can transform businesses, where I discovered my dedication to creating scalable, maintainable solutions that deliver measurable results.
          </p>
          
          <p className="text-lg">
            As a <strong className="text-white">Next.js Performance Pioneer</strong>, I focus on transforming ideas into polished, revenue-driving applications built for global scale and optimized for speed. I specialize in the Next.js App Router and the modern React ecosystem, with a strong emphasis on maximizing user experience (UX) and conversion rates through Core Web Vitals optimization, architectural scaling, and clean, maintainable backend API development.
          </p>

          <p className="text-lg">
            My philosophy centers on <strong className="text-white">Performance-Driven Full-Stack Engineering</strong> with a strong emphasis on scalability, maintainability, and measurable business outcomes. Every project I architect is designed to handle peak traffic, deliver exceptional user experiences, and drive tangible business growth.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

