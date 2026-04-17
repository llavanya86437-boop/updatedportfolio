import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Layers } from "lucide-react";
import { getProjects } from "@/lib/firebaseUtils";

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string;
}

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    getProjects((data) => {
      const projectsArray = data
        ? Object.values(data).map((proj: any) => ({
            id: proj.id,
            title: proj.title,
            description: proj.description,
            tags: proj.tags || "",
          }))
        : [];
      setProjects(projectsArray);
    });
  }, []);

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 lg:py-24" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold gradient-text inline-block mb-2 sm:mb-3">
            Projects
          </h2>
          <div className="w-12 sm:w-16 h-1 mx-auto rounded-full bg-primary/50" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto px-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.6 }}
              className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 hover-lift group gradient-border"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Layers size={22} className="text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags && project.tags.split(",").map((tag) => (
                  <span
                    key={tag.trim()}
                    className="text-[11px] px-2.5 py-1 rounded-full border border-primary/20 text-primary/80"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="text-center text-muted-foreground py-12">
            <p>No projects added yet.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;

