import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  getAchievements,
  addAchievement,
  updateAchievement,
  deleteAchievement,
} from "@/lib/firebaseUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Trash2, Plus, Save, X } from "lucide-react";

interface AchievementItem {
  id: string;
  title: string;
  link: string;
}

const AchievementsManager = () => {
  const [achievements, setAchievements] = useState<AchievementItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    link: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getAchievements((data) => {
      const achievementsArray = data
        ? Object.values(data).map((ach: any) => ({
            id: ach.id,
            title: ach.title,
            link: ach.link || "",
          }))
        : [];
      setAchievements(achievementsArray);
    });
  }, []);

  const handleAddAchievement = async () => {
    if (!formData.title.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    const result = await addAchievement(formData);

    if (result.success) {
      setFormData({ title: "", link: "" });
      setShowForm(false);
      setSuccess("Achievement added!");
      setTimeout(() => setSuccess(""), 2000);
    }
    setLoading(false);
  };

  const handleUpdateAchievement = async () => {
    if (!editingId) return;
    if (!formData.title.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    const result = await updateAchievement(editingId, formData);

    if (result.success) {
      setEditingId(null);
      setFormData({ title: "", link: "" });
      setSuccess("Achievement updated!");
      setTimeout(() => setSuccess(""), 2000);
    }
    setLoading(false);
  };

  const handleDeleteAchievement = async (id: string) => {
    if (confirm("Are you sure you want to delete this achievement?")) {
      setLoading(true);
      await deleteAchievement(id);
      setSuccess("Achievement deleted!");
      setTimeout(() => setSuccess(""), 2000);
      setLoading(false);
    }
  };

  const handleEdit = (achievement: AchievementItem) => {
    setEditingId(achievement.id);
    setFormData({
      title: achievement.title,
      link: achievement.link,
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
          <h2 className="font-display text-2xl font-bold">
            Manage Achievements
          </h2>
          {!showForm && (
            <Button
              onClick={() => setShowForm(true)}
              className="bg-primary hover:bg-primary/90 gap-2"
            >
              <Plus size={16} />
              Add Achievement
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
                  Achievement Title
                </Label>
                <Input
                  id="title"
                  placeholder="e.g., Cyber Security Junior Analyst"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="bg-muted/50 border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="link" className="font-medium">
                  Certificate Link (optional)
                </Label>
                <Input
                  id="link"
                  placeholder="https://example.com/certificate"
                  value={formData.link}
                  onChange={(e) =>
                    setFormData({ ...formData, link: e.target.value })
                  }
                  className="bg-muted/50 border-border"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={
                    editingId
                      ? handleUpdateAchievement
                      : handleAddAchievement
                  }
                  disabled={loading}
                  className="bg-primary hover:bg-primary/90 gap-2 flex-1"
                >
                  <Save size={16} />
                  {editingId ? "Update" : "Add"} Achievement
                </Button>
                <Button
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setFormData({ title: "", link: "" });
                  }}
                  variant="outline"
                >
                  <X size={16} />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Achievements List */}
        <div className="space-y-3">
          <AnimatePresence>
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center justify-between p-5 rounded-lg bg-muted/30 border border-border group hover:border-primary/50 transition-all"
              >
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-foreground">
                    {achievement.title}
                  </h3>
                  {achievement.link && (
                    <a
                      href={achievement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline"
                    >
                      View Certificate →
                    </a>
                  )}
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity ml-4 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(achievement)}
                    disabled={loading}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteAchievement(achievement.id)}
                    disabled={loading}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {achievements.length === 0 && !showForm && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No achievements added yet.</p>
          </div>
        )}
      </Card>
    </motion.div>
  );
};

export default AchievementsManager;
