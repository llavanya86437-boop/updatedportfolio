import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import { getContact } from "@/lib/firebaseUtils";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [contactInfo, setContactInfo] = useState({
    email: "",
    phone: "",
    linkedin: "",
  });

  useEffect(() => {
    getContact((data) => {
      setContactInfo(data || { email: "", phone: "", linkedin: "" });
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailTo = contactInfo.email || "your@email.com";
    const mailto = `mailto:${emailTo}?subject=Portfolio Contact from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}`;
    window.open(mailto);
    setForm({ name: "", email: "", message: "" });
  };

  const socials = [
    {
      icon: Mail,
      label: "Email",
      href: `mailto:${contactInfo.email}`,
      text: contactInfo.email || "your@email.com",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: contactInfo.linkedin?.startsWith("http")
        ? contactInfo.linkedin
        : `https://${contactInfo.linkedin}`,
      text: "LinkedIn Profile",
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com",
      text: "GitHub Profile",
    },
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-mesh" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold gradient-text inline-block mb-2 sm:mb-3">
            Get In Touch
          </h2>
          <div className="w-12 sm:w-16 h-1 mx-auto rounded-full bg-primary/50" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 max-w-5xl mx-auto px-2">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-4 sm:space-y-5"
          >
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              I'd love to connect! Feel free to reach out for collaborations, opportunities, or just a chat.
            </p>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 glass-card rounded-lg sm:rounded-xl p-3 sm:p-4 hover-lift group"
              >
                <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <s.icon size={16} className="text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground truncate">{s.label}</p>
                  <p className="text-xs sm:text-sm text-foreground truncate">{s.text}</p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 space-y-3 sm:space-y-4"
          >
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              maxLength={100}
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              maxLength={255}
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              maxLength={1000}
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all resize-none"
            />
            <button
              type="submit"
              className="glow-button w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm flex items-center justify-center gap-2 transition-transform hover:scale-[1.02]"
            >
              <Send size={16} /> Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
