"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/config";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHeroSection, setIsHeroSection] = useState(true);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      const hero = document.getElementById("home");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        setIsHeroSection(rect.bottom > 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = siteConfig.navLinks.map((link) => ({
    ...link,
    hasDropdown: link.label === "PROJECTS",
  }));

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out",
        isHeroSection
          ? "bg-[#faf9f6]/95 backdrop-blur-sm text-black shadow-sm"
          : "bg-black/95 backdrop-blur-md text-white shadow-lg"
      )}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className={cn(
              "text-xl font-bold font-poppins",
              isHeroSection ? "text-black" : "text-white"
            )}
          >
            Hayal
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium uppercase tracking-wide transition-colors flex items-center gap-1",
                  isHeroSection
                    ? "text-black hover:text-gray-700"
                    : "text-white hover:text-gray-300"
                )}
              >
                {link.label}
                {link.hasDropdown && (
                  <ChevronDown size={14} className="mt-0.5" />
                )}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className={cn(
                  "p-2 rounded-full border transition-colors",
                  isHeroSection
                    ? "border-black/20 hover:bg-black/5"
                    : "border-white/20 hover:bg-white/10"
                )}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun size={18} className={isHeroSection ? "text-black" : "text-white"} />
                ) : (
                  <Moon size={18} className={isHeroSection ? "text-black" : "text-white"} />
                )}
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={cn(
                "md:hidden p-2",
                isHeroSection ? "text-black" : "text-white"
              )}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            className={cn(
              "md:hidden py-4 space-y-2 border-t",
              isHeroSection ? "border-black/10" : "border-white/10"
            )}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block px-4 py-2 rounded-lg transition-colors uppercase text-sm font-medium",
                  isHeroSection
                    ? "text-black hover:bg-black/5"
                    : "text-white hover:bg-white/10"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

