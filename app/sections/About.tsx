"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Award, Heart, Sparkles, Users } from "lucide-react";
import Image from "next/image";

const stats = [
  { icon: Award, value: "10+", label: "Let zkušeností" },
  { icon: Users, value: "2000+", label: "Spokojených klientek" },
  { icon: Heart, value: "100%", label: "Spokojenost" },
  { icon: Sparkles, value: "50+", label: "Vychovaných studentů" },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-32 bg-[#FEF7EC] overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-[#600006]/5 blur-[100px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-0 w-[400px] h-[400px] rounded-full bg-[#600006]/3 blur-[80px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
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
              className="inline-block text-sm font-medium tracking-[0.3em] uppercase text-[#600006]/60 mb-4"
            >
              O mně
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl text-[#600006] mb-6"
            >
              Lucie <span className="italic">Schreiber</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-24 h-px bg-[#600006]/30 mx-auto"
            />
          </motion.div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Image Column */}
            <motion.div
              style={{ y: imageY }}
              className="relative"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[4/5] rounded-3xl overflow-hidden"
              >
                {/* Main Image */}
                <Image
                  src="/images/about.jpg"
                  alt="Lucie Schreiber - PMU Artist"
                  fill
                  className="object-cover"
                />
                
                {/* Glass Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#600006]/20 to-transparent" />
                
                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute -right-4 top-1/4 liquid-glass-dark rounded-2xl p-6 max-w-[200px]"
                >
                  <p className="text-[#FEF7EC] text-sm font-medium leading-relaxed">
                    &ldquo;Každý obličej vypráví příběh, já pomáhám napsat dokonalý úvod.&rdquo;
                  </p>
                </motion.div>
              </motion.div>

              {/* Decorative Frame */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 0.3 }}
                className="absolute -bottom-6 -left-6 w-full h-full border-2 border-[#600006]/20 rounded-3xl -z-10"
              />
            </motion.div>

            {/* Text Column */}
            <motion.div style={{ y: textY }} className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <h3 className="font-serif text-3xl sm:text-4xl text-[#600006] mb-6 leading-tight">
                  Transformuji krásu skrze umění permanentního makeupu
                </h3>
                <div className="space-y-4 text-[#600006]/70 leading-relaxed">
                  <p>
                    Vítejte v mém světě permanentního makeupu. Jsem Lucie Schreiber, 
                    certifikovaná PMU Mistryně a Trenérka s více než desetiletou zkušeností 
                    v tvorbě přirozených, krásných úprav, které ženám dodávají sebevědomí 
                    a pocit krásy.
                  </p>
                  <p>
                    Má cesta začala jednoduchým přesvědčením: každá žena si zaslouží 
                    probudit se s pocitem krásy. Díky pečlivé pozornosti k detailům a hlubokému 
                    porozumění obličejové estetice jsem pomohla tisícům klientek objevit 
                    jejich nejzářivější já.
                  </p>
                  <p>
                    Nad rámec samotných procedur mě velmi baví předávat své znalosti. 
                    Jako PMU trenérka jsem provedla více než 50 aspirujících umělců 
                    k zvládnutí tohoto jemného řemesla, čímž zajišťuji, že nejvyšší 
                    standardy bezpečnosti a umění budou v našem oboru nadále prosperovat.
                  </p>
                </div>
              </motion.div>

              {/* Signature */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="pt-4"
              >
                <p className="font-serif text-2xl italic text-[#600006]">Lucie Schreiber</p>
                <p className="text-sm text-[#600006]/60 uppercase tracking-wider">PMU Mistryně & Trenérka</p>
              </motion.div>
            </motion.div>
          </div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                className="liquid-glass-card rounded-2xl p-6 text-center group hover:scale-105 transition-transform duration-300"
              >
                <stat.icon className="w-6 h-6 text-[#600006] mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p className="font-serif text-3xl sm:text-4xl text-[#600006] mb-1">{stat.value}</p>
                <p className="text-sm text-[#600006]/60">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
