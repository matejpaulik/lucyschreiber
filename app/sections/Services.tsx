"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { 
  Sparkles, 
  Eye, 
  Smile, 
  GraduationCap, 
  ArrowRight,
  Clock,
  Shield,
  Heart
} from "lucide-react";
import Image from "next/image";

const services = [
  {
    id: 1,
    icon: Eye,
    title: "Obočí",
    subtitle: "Microblading & Powder Brows",
    description: "Dokonale tvarované obočí, které rámuje váš obličej přirozeně. Od microbladingových chloupků po jemné pudrové efekty, vytváříme váš ideální vzhled obočí.",
    features: ["Microblading", "Ombre Powder", "Combo Brows", "Korekce obočí"],
    duration: "2-3 hodiny",
    price: "od 4 000 Kč",
    image: "/images/gallery1.jpg",
  },
  {
    id: 2,
    icon: Smile,
    title: "Rty",
    subtitle: "Lip Blush & Korekce barev",
    description: "Zvýrazněte přirozenou barvu a tvar svých rtů. Naše technika lip blush dodává jemnou, přirozenou barvu, která vypadá svěže od rána do večera.",
    features: ["Lip Blush", "Plné zabarvení rtů", "Lip Liner", "Korekce barev"],
    duration: "2-3 hodiny",
    price: "od 5 000 Kč",
    image: "/images/promo.png",
  },
  {
    id: 3,
    icon: Sparkles,
    title: "Oční linky",
    subtitle: "Klasické & Stínové efekty",
    description: "Zvýrazněte své oči jemnou úpravou nebo odvážnou definicí. Od zahuštění řas po křídlové linky, probouzejte se každý den s dokonalýma očima.",
    features: ["Zahuštění řas", "Klasická linka", "Stínová linka", "Designerská linka"],
    duration: "1,5-2 hodiny",
    price: "od 3 500 Kč",
    image: "/images/work.jpg",
  },
  {
    id: 4,
    icon: GraduationCap,
    title: "Školení",
    subtitle: "PMU Kurzy & Mistrovské kurzy",
    description: "Učte se od certifikované mistryně. Komplexní výukové programy pro začátečníky i pokročilé umělce, kteří chtějí zdokonalit své řemeslo.",
    features: ["Základní kurz", "Pokročilé techniky", "Mistrovské kurzy", "Individuální mentoring"],
    duration: "1-5 dní",
    price: "od 15 000 Kč",
    image: "/images/studio2.jpg",
  },
];

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative py-32 bg-[#FEF7EC] overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[#600006]/5 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#600006]/3 blur-[100px]" />
      </div>

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 liquid-glass rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-[#600006]" />
              <span className="text-sm font-medium text-[#600006] tracking-wide uppercase">
                Co nabízím
              </span>
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl text-[#600006] mb-6"
            >
              Mé <span className="italic">služby</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-[#600006]/60 max-w-2xl mx-auto"
            >
              Od jemných úprav po odvážné transformace, objevte dokonalé 
              řešení permanentního makeupu šité na míru vaší jedinečné kráse.
            </motion.p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                onMouseEnter={() => setHoveredCard(service.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative"
              >
                <motion.div
                  className={`relative overflow-hidden rounded-3xl transition-all duration-500 ${
                    hoveredCard === service.id
                      ? "shadow-2xl shadow-[#600006]/20"
                      : "shadow-lg shadow-[#600006]/5"
                  }`}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#600006] via-[#600006]/80 to-[#600006]/40" />
                  </div>

                  {/* Content */}
                  <div className="relative p-8 lg:p-10 min-h-[400px] flex flex-col justify-between">
                    {/* Top Section */}
                    <div>
                      <motion.div
                        initial={{ scale: 1 }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="w-14 h-14 rounded-2xl liquid-glass flex items-center justify-center mb-6"
                      >
                        <service.icon className="w-7 h-7 text-[#FEF7EC]" />
                      </motion.div>

                      <h3 className="font-serif text-3xl lg:text-4xl text-[#FEF7EC] mb-2">
                        {service.title}
                      </h3>
                      <p className="text-[#FEF7EC]/70 text-sm uppercase tracking-wider mb-4">
                        {service.subtitle}
                      </p>
                      <p className="text-[#FEF7EC]/80 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="mt-6">
                      <div className="flex flex-wrap gap-2 mb-6">
                        {service.features.map((feature) => (
                          <span
                            key={feature}
                            className="px-3 py-1 text-xs font-medium text-[#FEF7EC] bg-[#FEF7EC]/10 rounded-full border border-[#FEF7EC]/20"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      {/* Meta Info */}
                      <div className="flex items-center justify-between pt-6 border-t border-[#FEF7EC]/20">
                        <div className="flex items-center gap-4 text-sm text-[#FEF7EC]/70">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {service.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Shield className="w-4 h-4" />
                            Certifikováno
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 text-center"
          >
            <p className="text-[#600006]/60 mb-6">
              Nejste si jistá, která služba je pro vás ta pravá?
            </p>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#600006] text-[#FEF7EC] rounded-full font-medium group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Rezervovat konzultaci zdarma
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
