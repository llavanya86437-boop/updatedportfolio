import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Globe, Paintbrush, GitBranch, Figma, Flame, Database } from "lucide-react";
import { getSkills } from "@/lib/firebaseUtils";

interface Skill {
  id: string;
  name: string;
  color?: string;
}

const iconMap: { [key: string]: any } = {
  Python: Code,
  HTML: Globe,
  CSS: Paintbrush,
  GitHub: GitBranch,
  Figma: Figma,
  Firebase: Flame,
  "DBMS Basics": Database,
};

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [skills, setSkills] = useState<Skill[]>([]);

  useEffect(() => {
    getSkills((data) => {
      const skillsArray = data
        ? Object.values(data).map((skill: any) => ({
            id: skill.id,
            name: skill.name,
            color: skill.color || "from-primary to-secondary",
          }))
        : [];
      setSkills(skillsArray);
    });
  }, []);

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-mesh" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold gradient-text inline-block mb-2 sm:mb-3">
            Skills
          </h2>
          <div className="w-12 sm:w-16 h-1 mx-auto rounded-full bg-primary/50" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-5 max-w-4xl mx-auto px-2">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.name] || Code;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                className="glass-card rounded-lg sm:rounded-xl p-4 sm:p-6 text-center hover-lift cursor-default group relative"
              >
                <div className={`w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br ${skill.color} flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity`}>
                  <Icon size={22} className="text-primary-foreground" />
                </div>
                <p className="font-display font-medium text-sm text-foreground">{skill.name}</p>
              </motion.div>
            );
          })}
        </div>

        {skills.length === 0 && (
          <div className="text-center text-muted-foreground py-12">
            <p>No skills added yet.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
