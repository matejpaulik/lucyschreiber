"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import Image from "next/image";

const galleryImages = [
  { id: 1, src: "/images/hero.jpg", category: "Studio", title: "Profesionální prostředí" },
  { id: 2, src: "/images/about.jpg", category: "Portrét", title: "Lucie Schreiber" },
  { id: 3, src: "/images/work.jpg", category: "Proces", title: "PMU Procedura" },
  { id: 4, src: "/images/studio1.jpg", category: "Zákulisí", title: "Studio Session" },
  { id: 5, src: "/images/studio2.jpg", category: "Studio", title: "Pracovní prostředí" },
  { id: 6, src: "/images/gallery1.jpg", category: "Výsledky", title: "Krásné výsledky" },
];

const categories = ["Vše", "Studio", "Proces", "Výsledky", "Portrét"];

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("Vše");
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);

  const filteredImages = activeCategory === "Vše" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "auto";
  };

  const navigateImage = (direction: "prev" | "next") => {
    if (selectedImage === null) return;
    const newIndex = direction === "prev" 
      ? (selectedImage - 1 + filteredImages.length) % filteredImages.length
      : (selectedImage + 1) % filteredImages.length;
    setSelectedImage(newIndex);
  };

  return (
    <section
      id="gallery"
      ref={containerRef}
      className="relative py-32 bg-[#FEF7EC] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] rounded-full bg-[#600006]/5 blur-[120px] -translate-y-1/2" />
      </div>

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 liquid-glass rounded-full mb-6"
            >
              <Camera className="w-4 h-4 text-[#600006]" />
              <span className="text-sm font-medium text-[#600006] tracking-wide uppercase">
                Portfolio
              </span>
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl text-[#600006] mb-6"
            >
              Má <span className="italic">Galerie</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-[#600006]/60 max-w-2xl mx-auto"
            >
              Nahlédněte do mého světa permanentního makeupu
            </motion.p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#600006] text-[#FEF7EC]"
                    : "liquid-glass text-[#600006] hover:bg-[rgba(96,0,6,0.1)]"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`relative group cursor-pointer overflow-hidden rounded-2xl ${
                    index === 0 ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                  onMouseEnter={() => setHoveredImage(image.id)}
                  onMouseLeave={() => setHoveredImage(null)}
                  onClick={() => openLightbox(index)}
                >
                  <div className={`relative ${index === 0 ? "aspect-[16/9]" : "aspect-square"}`}>
                    <Image
                      src={image.src}
                      alt={image.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-[#600006]/80 via-[#600006]/20 to-transparent"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredImage === image.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Glass Info Card */}
                    <motion.div
                      className="absolute bottom-4 left-4 right-4 liquid-glass-dark rounded-xl p-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ 
                        opacity: hoveredImage === image.id ? 1 : 0,
                        y: hoveredImage === image.id ? 0 : 20 
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-xs text-[#FEF7EC]/70 uppercase tracking-wider mb-1">
                        {image.category}
                      </p>
                      <p className="text-[#FEF7EC] font-medium">{image.title}</p>
                    </motion.div>

                    {/* Zoom Icon */}
                    <motion.div
                      className="absolute top-4 right-4 w-10 h-10 rounded-full liquid-glass flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ 
                        opacity: hoveredImage === image.id ? 1 : 0,
                        scale: hoveredImage === image.id ? 1 : 0.8 
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <ZoomIn className="w-5 h-5 text-[#600006]" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-[#000000]/95 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Close Button */}
            <motion.button
              className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-[#FEF7EC]/10 flex items-center justify-center text-[#FEF7EC] hover:bg-[#FEF7EC]/20 transition-colors"
              onClick={closeLightbox}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Navigation */}
            <motion.button
              className="absolute left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-[#FEF7EC]/10 flex items-center justify-center text-[#FEF7EC] hover:bg-[#FEF7EC]/20 transition-colors"
              onClick={(e) => { e.stopPropagation(); navigateImage("prev"); }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
            <motion.button
              className="absolute right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-[#FEF7EC]/10 flex items-center justify-center text-[#FEF7EC] hover:bg-[#FEF7EC]/20 transition-colors"
              onClick={(e) => { e.stopPropagation(); navigateImage("next"); }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>

            {/* Image */}
            <motion.div
              className="relative max-w-5xl max-h-[80vh] w-full mx-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={filteredImages[selectedImage].src}
                  alt={filteredImages[selectedImage].title}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="absolute -bottom-16 left-0 right-0 text-center">
                <p className="text-[#FEF7EC] font-medium text-lg">
                  {filteredImages[selectedImage].title}
                </p>
                <p className="text-[#FEF7EC]/60 text-sm">
                  {filteredImages[selectedImage].category}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
