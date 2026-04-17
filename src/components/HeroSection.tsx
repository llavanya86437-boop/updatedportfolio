import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { getProfile } from "@/lib/firebaseUtils";

// Profile image - will be resolved by Vite at build time if it exists
// If file doesn't exist, this will gracefully degrade to placeholder
const getProfileImagePath = () => {
  try {
    return new URL("../assets/profile.jpg", import.meta.url).href;
  } catch {
    return "";
  }
};

const HeroSection = () => {
  const [profile, setProfile] = useState({ name: "", role: "", about: "" });
  const [imageLoaded, setImageLoaded] = useState(false);
  const profileImagePath = getProfileImagePath();

  useEffect(() => {
    getProfile((data) => {
      setProfile(data || { name: "", role: "", about: "" });
    });
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8 },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section className="relative min-h-screen md:min-h-[100vh] flex items-center justify-center overflow-visible bg-mesh pt-20 sm:pt-24 md:pt-0">
      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-40 sm:w-64 md:w-72 h-40 sm:h-64 md:h-72 rounded-full bg-primary/10 blur-[80px] sm:blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-80 md:w-96 h-48 sm:h-80 md:h-96 rounded-full bg-accent/10 blur-[100px] sm:blur-[120px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto relative z-10">
        {/* Grid layout: Image on left (desktop), stacked on mobile */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center"
        >
          {/* Profile Image - shown first on mobile, left on desktop */}
          <motion.div
            variants={imageVariants}
            whileHover="hover"
            className="flex justify-center order-first md:order-first pt-8 md:pt-0"
          >
            <div className="relative w-56 sm:w-64 md:w-72 h-56 sm:h-64 md:h-72">
              {/* Animated border ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-primary/30"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* Profile image with smooth fade-in */}
              <motion.img
                src={profileImagePath}
                alt="Profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: imageLoaded ? 1 : 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageLoaded(false)}
                className="w-full h-full rounded-full object-cover shadow-2xl ring-offset-2 ring-2 ring-primary/50 hover:ring-primary/80 transition-all duration-300"
              />

              {/* Placeholder when image not loaded */}
              {!imageLoaded && (
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-muted-foreground/20 to-muted-foreground/5 flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-16 h-16 text-muted-foreground/40 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-xs text-muted-foreground/60">Add profile.jpg</p>
                  </div>
                </div>
              )}

              {/* Subtle glow overlay */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div className="text-center md:text-left">
            <motion.p
              variants={itemVariants}
              className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4"
            >
              Welcome to my portfolio
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
            >
              <span className="gradient-text">{profile.name || "Your Name"}</span>
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center md:justify-start gap-2 sm:gap-3 mb-6"
            >
              <span className="h-px w-4 sm:w-8 bg-primary/50" />
              <p className="text-sm sm:text-lg md:text-xl text-secondary font-display font-medium">
                {profile.role || "Developer"}
              </p>
              <span className="h-px w-4 sm:w-8 bg-accent/50" />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-muted-foreground max-w-2xl mb-8 sm:mb-10 leading-relaxed"
            >
              {profile.about || "Passionate about building real-world applications and learning modern technologies."}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4"
            >
              <a
                href="#projects"
                className="glow-button px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-primary text-primary-foreground font-medium text-xs sm:text-sm transition-transform hover:scale-105 w-full sm:w-auto text-center"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="glow-button px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-primary/30 text-foreground font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-transform hover:scale-105 hover:border-primary/60 w-full sm:w-auto"
              >
                <Mail size={16} /> Contact Me
              </a>
              <a
                href="#"
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg text-muted-foreground font-medium text-xs sm:text-sm flex items-center justify-center gap-2 hover:text-foreground transition-colors w-full sm:w-auto"
              >
                <Download size={16} /> Resume
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowDown size={20} className="animate-float" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
