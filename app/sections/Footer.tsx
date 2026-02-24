"use client";

import { motion } from "framer-motion";
import { Instagram, Phone, Mail, MapPin, ArrowUp, Heart } from "lucide-react";
import Image from "next/image";

const quickLinks = [
  { name: "Domů", href: "#home" },
  { name: "O mně", href: "#about" },
  { name: "Služby", href: "#services" },
  { name: "Galerie", href: "#gallery" },
  { name: "Kontakt", href: "#contact" },
];

const services = [
  { name: "Obočí", href: "#services" },
  { name: "Rty", href: "#services" },
  { name: "Oční linky", href: "#services" },
  { name: "Školení", href: "#services" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#600006] text-[#FEF7EC] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #FEF7EC 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }} />
      </div>

      {/* Main Footer Content */}
      <div className="section-padding relative z-10 pt-24 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative w-[160px] h-[90px] mb-6">
                  <Image
                    src="/logos/logo_yellow.png"
                    alt="Schreiber Art of PMU"
                    fill
                    className="object-contain"
                  />
                </div>
                <p className="text-[#FEF7EC]/70 text-sm leading-relaxed mb-6">
                  Kde se krása setkává s precizností. Profesionální služby permanentního makeupu 
                  a školení od certifikované PMU Mistryně Lucie Schreiber.
                </p>
                {/* Social Links */}
                <div className="flex items-center gap-3">
                  <motion.a
                    href="https://instagram.com/schreiber_pmu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#FEF7EC]/10 flex items-center justify-center hover:bg-[#FEF7EC]/20 transition-colors"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Instagram className="w-5 h-5" />
                  </motion.a>
                  <motion.a
                    href="tel:+420720242475"
                    className="w-10 h-10 rounded-full bg-[#FEF7EC]/10 flex items-center justify-center hover:bg-[#FEF7EC]/20 transition-colors"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Phone className="w-5 h-5" />
                  </motion.a>
                  <motion.a
                    href="mailto:info@schreiberpmu.cz"
                    className="w-10 h-10 rounded-full bg-[#FEF7EC]/10 flex items-center justify-center hover:bg-[#FEF7EC]/20 transition-colors"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Mail className="w-5 h-5" />
                  </motion.a>
                </div>
              </motion.div>
            </div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="font-serif text-lg mb-6">Rychlé odkazy</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="text-[#FEF7EC]/70 hover:text-[#FEF7EC] transition-colors text-sm inline-flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-[#FEF7EC] transition-all duration-300" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="font-serif text-lg mb-6">Služby</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.name}>
                    <a
                      href={service.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(service.href);
                      }}
                      className="text-[#FEF7EC]/70 hover:text-[#FEF7EC] transition-colors text-sm inline-flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-[#FEF7EC] transition-all duration-300" />
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="font-serif text-lg mb-6">Kontakt</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FEF7EC]/50 mt-0.5 flex-shrink-0" />
                  <span className="text-[#FEF7EC]/70 text-sm">
                    Praha, Česká republika
                  </span>
                </li>
                <li>
                  <a
                    href="tel:+420720242475"
                    className="flex items-center gap-3 text-[#FEF7EC]/70 hover:text-[#FEF7EC] transition-colors text-sm"
                  >
                    <Phone className="w-5 h-5 text-[#FEF7EC]/50 flex-shrink-0" />
                    +420 720 242 475
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@schreiberpmu.cz"
                    className="flex items-center gap-3 text-[#FEF7EC]/70 hover:text-[#FEF7EC] transition-colors text-sm"
                  >
                    <Mail className="w-5 h-5 text-[#FEF7EC]/50 flex-shrink-0" />
                    info@schreiberpmu.cz
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="border-t border-[#FEF7EC]/10 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Copyright */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-[#FEF7EC]/50 text-sm flex items-center gap-1"
              >
                © {new Date().getFullYear()} Schreiber Art of PMU. Vytvořeno s 
                <Heart className="w-4 h-4 text-red-400 fill-red-400" />
                v Praze
              </motion.p>

              {/* Back to Top */}
              <motion.button
                onClick={scrollToTop}
                className="flex items-center gap-2 text-[#FEF7EC]/50 hover:text-[#FEF7EC] transition-colors text-sm group"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Zpět nahoru
                <motion.span
                  className="w-8 h-8 rounded-full bg-[#FEF7EC]/10 flex items-center justify-center group-hover:bg-[#FEF7EC]/20 transition-colors"
                  whileHover={{ y: -2 }}
                >
                  <ArrowUp className="w-4 h-4" />
                </motion.span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Large Background Text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif text-[20vw] font-bold text-[#FEF7EC]/[0.02] whitespace-nowrap leading-none text-center"
        >
          SCHREIBER
        </motion.p>
      </div>
    </footer>
  );
}
