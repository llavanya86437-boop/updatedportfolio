import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { User, Code, Palette } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    { icon: Code, label: "Python Development" },
    { icon: Palette, label: "UI/UX Design" },
    { icon: User, label: "Continuous Learner" },
  ];

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-24 relative" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold gradient-text inline-block mb-2 sm:mb-3">
            About Me
          </h2>
          <div className="w-12 sm:w-16 h-1 mx-auto rounded-full bg-primary/50" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl mx-auto glass-card rounded-xl sm:rounded-2xl p-5 sm:p-8 md:p-10 hover-lift mx-4"
        >
          <p className="text-sm sm:text-base text-foreground/80 leading-relaxed text-center mb-6 sm:mb-8">
            I am a Computer Science student passionate about Python development, web technologies,
            and UI/UX design. I enjoy building real-world projects and continuously improving my
            technical and creative skills.
          </p>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.15 }}
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-primary/20 text-xs sm:text-sm text-muted-foreground whitespace-nowrap"
              >
                <item.icon size={16} className="text-primary" />
                {item.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
