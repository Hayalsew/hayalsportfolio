"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  const reviews = [
    { id: 1, avatar: "/images/review-1.jpg" },
    { id: 2, avatar: "/images/review-2.jpg" },
    { id: 3, avatar: "/images/review-3.jpg" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 hero-light-bg">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Name and Reviews */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Main Headline */}
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-black font-poppins leading-tight">
              HAYALSEW
              <br />
              ASRAT
            </h1>

            {/* Reviews Section */}
            <div className="space-y-4">
              {/* Avatar Stack */}
              <div className="flex items-center -space-x-3">
                {reviews.map((review, index) => (
                  <div
                    key={review.id}
                    className="relative w-12 h-12 rounded-full border-2 border-white overflow-hidden bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center"
                    style={{ zIndex: reviews.length - index }}
                  >
                    <span className="text-gray-600 font-semibold text-xs">
                      {String.fromCharCode(65 + index)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Review Stats */}
              <div className="space-y-1">
                <p className="text-black font-medium text-sm">
                  100+ reviews (4.96 of 5)
                </p>
                <p className="text-gray-600 text-xs">
                  Five-star reviews from my esteemed clients.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Profile Image and Intro */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Profile Image Container */}
            <div className="relative max-w-md mx-auto lg:max-w-lg">
              <div className="relative w-full aspect-[4/5] profile-image-tilted">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 border-4 border-white shadow-2xl rounded-lg overflow-hidden flex items-center justify-center">
                  <Image
                    src="/images/profile.jpg"
                    alt="Hayalsew Asrat, Alemu"
                    fill
                    className="object-cover"
                    priority
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = '<div class="w-full h-full flex items-center justify-center"><div class="text-center"><div class="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center"><span class="text-white text-4xl font-bold">HA</span></div><p class="text-gray-600 text-sm">Profile Image</p></div></div>';
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Introduction Text */}
            <div className="mt-8 space-y-6 text-center lg:text-left">
              <p className="text-black text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
                Hi, I'm Hayalsew, a passionate{" "}
                <strong className="font-semibold">Elite Full-Stack Developer</strong> dedicated to creating{" "}
                <strong className="font-semibold">high-performance, scalable digital products</strong> that drive business results.
              </p>

              {/* CTA Button */}
              <Link
                href="#contact"
                className="inline-block px-8 py-4 bg-black text-white font-medium rounded-lg hover:bg-gray-900 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
              >
                Get in touch
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
