"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/lib/use-scroll-animation";

const skills = {
  frontend: [
    { name: "Next.js", icon: "⚡" },
    { name: "React", icon: "⚛️" },
    { name: "TypeScript", icon: "📘" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "💅" },
  ],
  backend: [
    { name: "Node.js", icon: "🟢" },
    { name: "Next.js API Routes", icon: "🔌" },
    { name: "RESTful APIs", icon: "🌐" },
    { name: "Database Design", icon: "🗄️" },
  ],
  performance: [
    { name: "Core Web Vitals", icon: "⚡" },
    { name: "Lighthouse Optimization", icon: "🔍" },
    { name: "SEO", icon: "📈" },
    { name: "Performance Monitoring", icon: "📊" },
  ],
  tools: [
    { name: "Git", icon: "🔀" },
    { name: "Vercel", icon: "▲" },
    { name: "VS Code", icon: "💻" },
    { name: "Figma", icon: "🎨" },
  ],
};

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div ref={ref} className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-semibold text-white mb-12 font-poppins"
        >
          Skills & Expertise
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(skills).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="bg-white/5 rounded-lg p-6 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all"
            >
              <h3 className="text-lg font-semibold text-white mb-4 capitalize">
                {category.replace(/([A-Z])/g, " $1").trim()}
              </h3>
              <div className="space-y-3">
                {items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center space-x-2 text-white/80"
                  >
                    <span className="text-xl">{skill.icon}</span>
                    <span className="text-sm">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

