import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { clearAdminSession } from "@/lib/authUtils";
import { getProfile, updateProfile } from "@/lib/firebaseUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut, Settings } from "lucide-react";
import SkillsManager from "./components/SkillsManager";
import ProjectsManager from "./components/ProjectsManager";
import AchievementsManager from "./components/AchievementsManager";
import CertificatesManager from "./components/CertificatesManager";
import ContactManager from "./components/ContactManager";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ name: "", role: "", about: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getProfile((data) => {
      setProfile(data || { name: "", role: "", about: "" });
    });
  }, []);

  const handleLogout = () => {
    clearAdminSession();
    navigate("/admin/login");
  };

  const handleSettingsClick = () => {
    navigate("/admin/settings");
  };

  const handleProfileUpdate = async () => {
    setLoading(true);
    const result = await updateProfile(profile);
    if (result.success) {
      setSuccess("Profile updated successfully!");
      setTimeout(() => setSuccess(""), 3000);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="glass-card border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold gradient-text">
              Admin Dashboard
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              Manage your portfolio content
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={handleSettingsClick}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <Settings size={16} />
              Settings
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="gap-2 text-destructive hover:text-destructive"
            >
              <LogOut size={16} />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-8">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card rounded-2xl p-8">
                <h2 className="font-display text-2xl font-bold mb-6">
                  Profile Information
                </h2>

                <div className="space-y-5 max-w-2xl">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-medium">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your full name"
                      value={profile.name}
                      onChange={(e) =>
                        setProfile({ ...profile, name: e.target.value })
                      }
                      className="bg-muted/50 border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role" className="font-medium">
                      Role / Title
                    </Label>
                    <Input
                      id="role"
                      type="text"
                      placeholder="e.g., Full Stack Developer"
                      value={profile.role}
                      onChange={(e) =>
                        setProfile({ ...profile, role: e.target.value })
                      }
                      className="bg-muted/50 border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="about" className="font-medium">
                      About Me
                    </Label>
                    <textarea
                      id="about"
                      placeholder="Write something about yourself..."
                      value={profile.about}
                      onChange={(e) =>
                        setProfile({ ...profile, about: e.target.value })
                      }
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all resize-none"
                    />
                  </div>

                  {success && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 rounded-lg bg-green-500/10 text-green-500 text-sm border border-green-500/30"
                    >
                      {success}
                    </motion.div>
                  )}

                  <Button
                    onClick={handleProfileUpdate}
                    disabled={loading}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
                  >
                    {loading ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills">
            <SkillsManager />
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects">
            <ProjectsManager />
          </TabsContent>

          {/* Certificates Tab */}
          <TabsContent value="certificates">
            <CertificatesManager />
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements">
            <AchievementsManager />
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact">
            <ContactManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
