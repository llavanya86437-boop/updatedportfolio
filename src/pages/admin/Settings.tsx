import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getAdmin, updateAdmin } from "@/lib/firebaseUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

const AdminSettings = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [dbAdmin, setDbAdmin] = useState<any>(null);

  useEffect(() => {
    getAdmin((admin) => {
      setDbAdmin(admin);
      setUsername(admin.username || "");
    });
  }, []);

  const handleUpdateUsername = async () => {
    if (!username.trim()) {
      setError("Username cannot be empty");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    const result = await updateAdmin(username, dbAdmin?.password || "");

    if (result.success) {
      setSuccess("Username updated successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } else {
      setError("Failed to update username");
    }
    setLoading(false);
  };

  const handleUpdatePassword = async () => {
    setError("");
    setSuccess("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please fill in all password fields");
      return;
    }

    if (currentPassword !== dbAdmin?.password) {
      setError("Current password is incorrect");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters");
      return;
    }

    setLoading(true);

    const result = await updateAdmin(username, newPassword);

    if (result.success) {
      setSuccess("Password updated successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setSuccess(""), 3000);
    } else {
      setError("Failed to update password");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="glass-card border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-2"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>
          <h1 className="font-display text-2xl font-bold gradient-text">
            Admin Settings
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="space-y-6">
          {/* Change Username */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="glass-card rounded-2xl p-8">
              <h2 className="font-display text-xl font-bold mb-6">
                Change Username
              </h2>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username" className="font-medium">
                    New Username
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter new username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={loading}
                    className="bg-muted/50 border-border"
                  />
                </div>

                <Button
                  onClick={handleUpdateUsername}
                  disabled={loading || !username.trim()}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium w-full"
                >
                  {loading ? "Saving..." : "Update Username"}
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Change Password */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Card className="glass-card rounded-2xl p-8">
              <h2 className="font-display text-xl font-bold mb-6">
                Change Password
              </h2>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current" className="font-medium">
                    Current Password
                  </Label>
                  <Input
                    id="current"
                    type="password"
                    placeholder="Enter current password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    disabled={loading}
                    className="bg-muted/50 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="new" className="font-medium">
                    New Password
                  </Label>
                  <Input
                    id="new"
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={loading}
                    className="bg-muted/50 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm" className="font-medium">
                    Confirm New Password
                  </Label>
                  <Input
                    id="confirm"
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={loading}
                    className="bg-muted/50 border-border"
                  />
                </div>

                <Button
                  onClick={handleUpdatePassword}
                  disabled={
                    loading ||
                    !currentPassword ||
                    !newPassword ||
                    !confirmPassword
                  }
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium w-full"
                >
                  {loading ? "Saving..." : "Update Password"}
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Alerts */}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm"
            >
              {error}
            </motion.div>
          )}

          {success && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-500 text-sm"
            >
              {success}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
