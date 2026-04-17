import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  getProjects,
  addProject,
  updateProject,
  deleteProject,
} from "@/lib/firebaseUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Trash2, Plus, Save, X } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string;
}

const ProjectsManager = () => {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tags: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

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

  const handleAddProject = async () => {
    if (!formData.title.trim() || !formData.description.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    const result = await addProject(formData);

    if (result.success) {
      setFormData({ title: "", description: "", tags: "" });
      setShowForm(false);
      setSuccess("Project added!");
      setTimeout(() => setSuccess(""), 2000);
    }
    setLoading(false);
  };

  const handleUpdateProject = async () => {
    if (!editingId) return;
    if (!formData.title.trim() || !formData.description.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    const result = await updateProject(editingId, formData);

    if (result.success) {
      setEditingId(null);
      setFormData({ title: "", description: "", tags: "" });
      setSuccess("Project updated!");
      setTimeout(() => setSuccess(""), 2000);
    }
    setLoading(false);
  };

  const handleDeleteProject = async (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      setLoading(true);
      await deleteProject(id);
      setSuccess("Project deleted!");
      setTimeout(() => setSuccess(""), 2000);
      setLoading(false);
    }
  };

  const handleEdit = (project: ProjectItem) => {
    setEditingId(project.id);
    setFormData({
      title: project.title,
      description: project.description,
      tags: project.tags,
    });
    setShowForm(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="glass-card rounded-2xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold">Manage Projects</h2>
          {!showForm && (
            <Button
              onClick={() => setShowForm(true)}
              className="bg-primary hover:bg-primary/90 gap-2"
            >
              <Plus size={16} />
              Add Project
            </Button>
          )}
        </div>

        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 rounded-lg bg-green-500/10 text-green-500 text-sm border border-green-500/30 mb-6"
          >
            {success}
          </motion.div>
        )}

        {/* Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 p-6 rounded-xl bg-muted/30 border border-border space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="title" className="font-medium">
                  Project Title
                </Label>
                <Input
                  id="title"
                  placeholder="Enter project title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="bg-muted/50 border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="font-medium">
                  Description
                </Label>
                <textarea
                  id="description"
                  placeholder="Enter project description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags" className="font-medium">
                  Tags (comma-separated)
                </Label>
                <Input
                  id="tags"
                  placeholder="e.g., React, Tailwind, Firebase"
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                  className="bg-muted/50 border-border"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={
                    editingId ? handleUpdateProject : handleAddProject
                  }
                  disabled={loading}
                  className="bg-primary hover:bg-primary/90 gap-2 flex-1"
                >
                  <Save size={16} />
                  {editingId ? "Update" : "Add"} Project
                </Button>
                <Button
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setFormData({ title: "", description: "", tags: "" });
                  }}
                  variant="outline"
                >
                  <X size={16} />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Projects List */}
        <div className="grid gap-4">
          <AnimatePresence>
            {projects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-5 rounded-lg bg-muted/30 border border-border hover:border-primary/50 transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity ml-4 shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(project)}
                      disabled={loading}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteProject(project.id)}
                      disabled={loading}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
                {project.tags && (
                  <div className="flex flex-wrap gap-2">
                    {project.tags.split(",").map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-full border border-primary/20 text-primary/80"
                      >
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {projects.length === 0 && !showForm && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No projects added yet.</p>
          </div>
        )}
      </Card>
    </motion.div>
  );
};

export default ProjectsManager;
