"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Clock,
  Send,
  CheckCircle,
  ArrowRight
} from "lucide-react";

const contactInfo = [
  { icon: MapPin, label: "Lokace", value: "Praha, Česká republika", href: "#" },
  { icon: Phone, label: "Telefon", value: "+420 720 242 475", href: "tel:+420720242475" },
  { icon: Mail, label: "Email", value: "info@schreiberpmu.cz", href: "mailto:info@schreiberpmu.cz" },
  { icon: Instagram, label: "Instagram", value: "@schreiber_pmu", href: "https://instagram.com/schreiber_pmu" },
];

const workingHours = [
  { day: "Pondělí - Pátek", hours: "9:00 - 18:00" },
  { day: "Sobota", hours: "10:00 - 15:00" },
  { day: "Neděle", hours: "Zavřeno" },
];

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: "", email: "", phone: "", service: "", message: "" });
    
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative py-32 bg-[#FEF7EC] overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-[#600006]/5 blur-[150px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#600006]/3 blur-[120px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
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
              className="inline-flex items-center gap-2 px-4 py-2 liquid-glass rounded-full mb-6"
            >
              <Mail className="w-4 h-4 text-[#600006]" />
              <span className="text-sm font-medium text-[#600006] tracking-wide uppercase">
                Kontakt
              </span>
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl text-[#600006] mb-6"
            >
              Rezervujte <span className="italic">konzultaci</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-[#600006]/60 max-w-2xl mx-auto"
            >
              Připravena zvýraznit svou přirozenou krásu? Pojďme probrat, jak vám mohu 
              pomoci dosáhnout vašeho vysněného vzhledu.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Contact Cards */}
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-4 p-4 liquid-glass-card rounded-2xl group hover:scale-[1.02] transition-transform duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#600006]/10 flex items-center justify-center group-hover:bg-[#600006] transition-colors duration-300">
                      <item.icon className="w-5 h-5 text-[#600006] group-hover:text-[#FEF7EC] transition-colors duration-300" />
                    </div>
                    <div>
                      <p className="text-xs text-[#600006]/60 uppercase tracking-wider">{item.label}</p>
                      <p className="text-[#600006] font-medium">{item.value}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#600006]/40 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  </motion.a>
                ))}
              </div>

              {/* Working Hours */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.9 }}
                className="liquid-glass-card rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-[#600006]" />
                  <h3 className="font-serif text-xl text-[#600006]">Ordinační hodiny</h3>
                </div>
                <div className="space-y-3">
                  {workingHours.map((schedule) => (
                    <div key={schedule.day} className="flex justify-between text-sm">
                      <span className="text-[#600006]/70">{schedule.day}</span>
                      <span className="text-[#600006] font-medium">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Instagram Preview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1 }}
                className="liquid-glass-dark rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Instagram className="w-5 h-5 text-[#FEF7EC]" />
                  <h3 className="font-serif text-xl text-[#FEF7EC]">Sledujte mě</h3>
                </div>
                <p className="text-[#FEF7EC]/70 text-sm mb-4">
                  Denní inspirace, pohled do zákulisí a nádherné transformace.
                </p>
                <a
                  href="https://instagram.com/schreiber_pmu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#FEF7EC] text-sm font-medium hover:underline"
                >
                  @schreiber_pmu
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            </motion.div>

            {/* Contact Form Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="lg:col-span-3"
            >
              <div className="liquid-glass-card rounded-3xl p-8 lg:p-10">
                <h3 className="font-serif text-2xl lg:text-3xl text-[#600006] mb-2">
                  Napište mi zprávu
                </h3>
                <p className="text-[#600006]/60 mb-8">
                  Vyplňte formulář níže a já se vám ozvu do 24 hodin.
                </p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6"
                    >
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </motion.div>
                    <h4 className="font-serif text-2xl text-[#600006] mb-2">Děkuji!</h4>
                    <p className="text-[#600006]/60">Vaše zpráva byla úspěšně odeslána.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      {/* Name Field */}
                      <div className="relative">
                        <motion.label
                          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                            focusedField === "name" || formState.name
                              ? "top-1 text-xs text-[#600006]/60"
                              : "top-4 text-sm text-[#600006]/40"
                          }`}
                        >
                          Vaše jméno
                        </motion.label>
                        <input
                          type="text"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          onFocus={() => setFocusedField("name")}
                          onBlur={() => setFocusedField(null)}
                          required
                          className="w-full px-4 pt-6 pb-2 bg-[#FEF7EC]/50 border border-[#600006]/10 rounded-xl focus:border-[#600006]/30 focus:outline-none focus:ring-0 transition-colors text-[#600006]"
                        />
                      </div>

                      {/* Email Field */}
                      <div className="relative">
                        <motion.label
                          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                            focusedField === "email" || formState.email
                              ? "top-1 text-xs text-[#600006]/60"
                              : "top-4 text-sm text-[#600006]/40"
                          }`}
                        >
                          Emailová adresa
                        </motion.label>
                        <input
                          type="email"
                          name="email"
                          value={formState.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField("email")}
                          onBlur={() => setFocusedField(null)}
                          required
                          className="w-full px-4 pt-6 pb-2 bg-[#FEF7EC]/50 border border-[#600006]/10 rounded-xl focus:border-[#600006]/30 focus:outline-none focus:ring-0 transition-colors text-[#600006]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      {/* Phone Field */}
                      <div className="relative">
                        <motion.label
                          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                            focusedField === "phone" || formState.phone
                              ? "top-1 text-xs text-[#600006]/60"
                              : "top-4 text-sm text-[#600006]/40"
                          }`}
                        >
                          Telefonní číslo
                        </motion.label>
                        <input
                          type="tel"
                          name="phone"
                          value={formState.phone}
                          onChange={handleChange}
                          onFocus={() => setFocusedField("phone")}
                          onBlur={() => setFocusedField(null)}
                          className="w-full px-4 pt-6 pb-2 bg-[#FEF7EC]/50 border border-[#600006]/10 rounded-xl focus:border-[#600006]/30 focus:outline-none focus:ring-0 transition-colors text-[#600006]"
                        />
                      </div>

                      {/* Service Select */}
                      <div className="relative">
                        <select
                          name="service"
                          value={formState.service}
                          onChange={handleChange}
                          className="w-full px-4 py-4 bg-[#FEF7EC]/50 border border-[#600006]/10 rounded-xl focus:border-[#600006]/30 focus:outline-none focus:ring-0 transition-colors text-[#600006] appearance-none cursor-pointer"
                        >
                          <option value="">Vyberte službu</option>
                          <option value="eyebrows">Obočí</option>
                          <option value="lips">Rty</option>
                          <option value="eyeliner">Oční linky</option>
                          <option value="training">Školení</option>
                          <option value="consultation">Obecná konzultace</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                          <svg className="w-4 h-4 text-[#600006]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Message Field */}
                    <div className="relative">
                      <motion.label
                        className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                          focusedField === "message" || formState.message
                            ? "top-1 text-xs text-[#600006]/60"
                            : "top-4 text-sm text-[#600006]/40"
                        }`}
                      >
                        Vaše zpráva
                      </motion.label>
                      <textarea
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        rows={4}
                        required
                        className="w-full px-4 pt-6 pb-2 bg-[#FEF7EC]/50 border border-[#600006]/10 rounded-xl focus:border-[#600006]/30 focus:outline-none focus:ring-0 transition-colors text-[#600006] resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-[#600006] text-[#FEF7EC] rounded-xl font-medium text-sm uppercase tracking-wider hover:bg-[#8a0009] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            className="w-5 h-5 border-2 border-[#FEF7EC]/30 border-t-[#FEF7EC] rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          Odesílání...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Odeslat zprávu
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
