"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Instagram, Phone } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { name: "Domů", href: "#home" },
  { name: "O mně", href: "#about" },
  { name: "Služby", href: "#services" },
  { name: "Galerie", href: "#gallery" },
  { name: "Kontakt", href: "#contact" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3"
            : "py-6"
        }`}
      >
        <div className="section-padding">
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              isScrolled
                ? "bg-[#600006]/90 backdrop-blur-xl rounded-full px-6 py-3 shadow-lg"
                : "px-2"
            }`}
          >
            {/* Logo - BIGGER */}
            <motion.a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="relative z-10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`relative transition-all duration-300 ${isScrolled ? 'w-[140px] h-[50px]' : 'w-[180px] h-[65px]'}`}>
                <Image
                  src="/logos/logo_yellow.png"
                  alt="Schreiber Art of PMU"
                  fill
                  className="object-contain drop-shadow-lg"
                  priority
                />
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className={`text-sm font-medium tracking-wide uppercase transition-colors relative group ${
                    isScrolled
                      ? "text-[#FEF7EC] hover:text-[#D4AF37]"
                      : "text-[#D4AF37] hover:text-[#FFD700]"
                  }`}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                      isScrolled ? "bg-[#D4AF37]" : "bg-[#D4AF37]"
                    }`}
                  />
                </motion.a>
              ))}
            </div>

            {/* CTA & Social */}
            <div className="hidden lg:flex items-center gap-4">
              <motion.a
                href="https://instagram.com/schreiber_pmu"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-full transition-colors ${
                  isScrolled
                    ? "text-[#FEF7EC] hover:bg-[#FEF7EC]/10"
                    : "text-[#D4AF37] hover:bg-[#D4AF37]/10"
                }`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="tel:+420720242475"
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  isScrolled
                    ? "bg-[#D4AF37] text-[#2D0003] hover:bg-[#FFD700]"
                    : "bg-[#D4AF37] text-[#2D0003] hover:bg-[#FFD700]"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-4 h-4" />
                <span>Rezervovat</span>
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-full transition-colors z-50 ${
                isMobileMenuOpen
                  ? "text-[#D4AF37]"
                  : isScrolled
                  ? "text-[#FEF7EC]"
                  : "text-[#D4AF37]"
              }`}
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#2D0003]/98 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-8"
            >
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                  className="text-3xl font-serif text-[#D4AF37] hover:text-[#FFD700] transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3, delay: 0.35 }}
                className="flex items-center gap-6 mt-8"
              >
                <a
                  href="https://instagram.com/schreiber_pmu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-[#D4AF37] text-[#2D0003]"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="tel:+420720242475"
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#D4AF37] text-[#2D0003] font-medium"
                >
                  <Phone className="w-5 h-5" />
                  <span>Rezervovat</span>
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
