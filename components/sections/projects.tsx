"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/lib/use-scroll-animation";

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="bg-white/5 rounded-lg overflow-hidden border border-white/10 hover:border-white/20 transition-all">
      <div className="relative h-48 bg-gradient-to-br from-white/10 to-white/5">
        {!imageError ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 rounded-lg bg-white/20 flex items-center justify-center">
                <span className="text-white text-2xl">📱</span>
              </div>
              <p className="text-white/60 text-xs">Project Preview</p>
            </div>
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-2">
          {project.title}
        </h3>
        <p className="text-white/80 text-sm mb-4 line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-white/10 text-white/80 text-xs rounded"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          <a
            href={project.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-white/80 hover:text-white transition-colors text-sm"
          >
            <ExternalLink size={16} className="mr-1" />
            Demo
          </a>
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-white/80 hover:text-white transition-colors text-sm"
          >
            <Github size={16} className="mr-1" />
            Code
          </a>
        </div>
      </div>
    </div>
  );
}

const projects = [
  {
    id: 1,
    title: "Hayalsew's Portfolio",
    description: "Facing the challenge of a high-traffic booking platform struggling with seasonal load and poor user experience, I architected a Server-Side Rendered (SSR) hotel reservation system using Next.js. This solution prioritized optimized data fetching and scalable architecture, achieving a 98/100 Lighthouse score to ensure seamless peak performance and superior stability.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "SSR"],
    demoLink: "#",
    githubLink: "#",
    image: "/images/portfolio.jpg",
    category: "Next.js",
  },
  {
    id: 2,
    title: "Amazon UI Recreation",
    description: "A pixel-perfect recreation of Amazon's e-commerce interface, focusing on responsive design, performance optimization, and user experience. Built with modern React patterns and optimized for Core Web Vitals.",
    techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    demoLink: "#",
    githubLink: "#",
    image: "/images/amazon.jpg",
    category: "React",
  },
  {
    id: 3,
    title: "Apple UI Recreation",
    description: "Premium UI recreation of Apple's product showcase pages, emphasizing smooth animations, clean typography, and exceptional visual hierarchy. Achieved perfect Lighthouse scores across all metrics.",
    techStack: ["Next.js", "Framer Motion", "TypeScript"],
    demoLink: "#",
    githubLink: "#",
    image: "/images/apple.jpg",
    category: "Next.js",
  },
  {
    id: 4,
    title: "Netflix UI Recreation",
    description: "Full-featured Netflix clone with video streaming interface, dynamic content loading, and responsive design. Implemented server-side rendering for optimal performance and SEO.",
    techStack: ["Next.js", "React", "TypeScript", "API"],
    demoLink: "#",
    githubLink: "#",
    image: "/images/netflix.jpg",
    category: "Next.js",
  },
  {
    id: 5,
    title: "Seket Hotel",
    description: "Complete hotel booking platform with real-time availability, payment integration, and admin dashboard. Built for scalability and high traffic with optimized database queries and caching strategies.",
    techStack: ["Next.js", "Node.js", "PostgreSQL", "API"],
    demoLink: "#",
    githubLink: "#",
    image: "/images/seket-hotel.jpg",
    category: "API",
  },
  {
    id: 6,
    title: "Seket Lottery",
    description: "Secure lottery system with real-time draw mechanics, user authentication, and transaction management. Implemented with security best practices and performance optimization.",
    techStack: ["Next.js", "TypeScript", "API", "Authentication"],
    demoLink: "#",
    githubLink: "#",
    image: "/images/seket-lottery.jpg",
    category: "API",
  },
];

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const { ref, isVisible } = useScrollAnimation();

  const filters = ["all", "Next.js", "API", "React", "TypeScript"];

  const filteredProjects =
    selectedFilter === "all"
      ? projects
      : projects.filter((project) =>
          project.techStack.some(
            (tech) => tech.toLowerCase() === selectedFilter.toLowerCase()
          ) || project.category === selectedFilter
        );

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div ref={ref} className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-semibold text-white mb-12 font-poppins"
        >
          Featured Projects
        </motion.h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedFilter === filter
                  ? "bg-white text-black"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

