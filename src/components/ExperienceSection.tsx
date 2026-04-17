import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, Rocket } from "lucide-react";

const items = [
  {
    icon: BookOpen,
    title: "Learning Backend Development",
    description: "Building server-side skills with Python and exploring frameworks for robust APIs.",
  },
  {
    icon: Rocket,
    title: "Exploring Full-Stack Development",
    description: "Bridging frontend and backend to create complete, deployable applications.",
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-12 sm:py-16 md:py-20 lg:py-24" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold gradient-text inline-block mb-2 sm:mb-3">
            Learning Journey
          </h2>
          <div className="w-12 sm:w-16 h-1 mx-auto rounded-full bg-primary/50" />
        </motion.div>

        <div className="max-w-3xl mx-auto relative px-2">
          {/* Timeline line */}
          <div className="absolute left-3 sm:left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/30 to-transparent hidden sm:block" />

          <div className="space-y-6 sm:space-y-8">
            {items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.2, duration: 0.6 }}
                className="flex gap-3 sm:gap-5 sm:pl-16 relative"
              >
                <div className="hidden sm:flex absolute left-0 w-12 h-12 rounded-full bg-primary/10 border border-primary/30 items-center justify-center shrink-0">
                  <item.icon size={18} className="text-primary" />
                </div>
                <div className="glass-card rounded-lg sm:rounded-xl p-4 sm:p-6 flex-1 hover-lift">
                  <div className="flex items-center gap-2 mb-2 sm:hidden">
                    <item.icon size={16} className="text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-sm sm:text-base text-foreground mb-1">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
