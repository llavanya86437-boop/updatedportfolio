import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  getSkills,
  addSkill,
  updateSkill,
  deleteSkill,
} from "@/lib/firebaseUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Trash2, Plus, Edit2, Check, X } from "lucide-react";

interface SkillItem {
  id: string;
  name: string;
  color?: string;
}

const SkillsManager = () => {
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [newSkill, setNewSkill] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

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

  const handleAddSkill = async () => {
    if (!newSkill.trim()) return;

    setLoading(true);
    const result = await addSkill({
      name: newSkill,
      color: "from-primary to-secondary",
    });

    if (result.success) {
      setNewSkill("");
      setSuccess("Skill added!");
      setTimeout(() => setSuccess(""), 2000);
    }
    setLoading(false);
  };

  const handleUpdateSkill = async (id: string) => {
    if (!editValue.trim()) return;

    setLoading(true);
    const result = await updateSkill(id, { name: editValue });

    if (result.success) {
      setEditingId(null);
      setEditValue("");
      setSuccess("Skill updated!");
      setTimeout(() => setSuccess(""), 2000);
    }
    setLoading(false);
  };

  const handleDeleteSkill = async (id: string) => {
    if (confirm("Are you sure you want to delete this skill?")) {
      setLoading(true);
      await deleteSkill(id);
      setSuccess("Skill deleted!");
      setTimeout(() => setSuccess(""), 2000);
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="glass-card rounded-2xl p-8">
        <h2 className="font-display text-2xl font-bold mb-6">Manage Skills</h2>

        {/* Add New Skill */}
        <div className="mb-8 p-6 rounded-xl bg-muted/30 border border-border">
          <Label className="font-medium mb-3 block">Add New Skill</Label>
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Enter skill name (e.g., React, Python)"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAddSkill()}
              disabled={loading}
              className="bg-muted/50 border-border flex-1"
            />
            <Button
              onClick={handleAddSkill}
              disabled={loading || !newSkill.trim()}
              className="bg-primary hover:bg-primary/90 gap-2"
            >
              <Plus size={16} />
              Add
            </Button>
          </div>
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

        {/* Skills List */}
        <div className="space-y-3">
          <AnimatePresence>
            {skills.map((skill) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border group hover:border-primary/50 transition-all"
              >
                {editingId === skill.id ? (
                  <div className="flex gap-2 flex-1">
                    <Input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      className="bg-muted/50 border-border flex-1"
                      autoFocus
                    />
                    <Button
                      size="sm"
                      onClick={() => handleUpdateSkill(skill.id)}
                      disabled={loading}
                      className="bg-green-500/20 hover:bg-green-500/30 text-green-500"
                    >
                      <Check size={16} />
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => setEditingId(null)}
                      variant="outline"
                    >
                      <X size={16} />
                    </Button>
                  </div>
                ) : (
                  <>
                    <span className="font-medium text-foreground">
                      {skill.name}
                    </span>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingId(skill.id);
                          setEditValue(skill.name);
                        }}
                        disabled={loading}
                        className="gap-1"
                      >
                        <Edit2 size={14} />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteSkill(skill.id)}
                        disabled={loading}
                        className="gap-1 text-destructive hover:text-destructive"
                      >
                        <Trash2 size={14} />
                        Delete
                      </Button>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {skills.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No skills added yet. Add your first skill above!</p>
          </div>
        )}
      </Card>
    </motion.div>
  );
};

export default SkillsManager;
