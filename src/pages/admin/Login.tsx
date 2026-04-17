import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getAdmin } from "@/lib/firebaseUtils";
import { setAdminSession, isAdminLoggedIn } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { AlertCircle, CheckCircle } from "lucide-react";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [dbAdmin, setDbAdmin] = useState<any>(null);

  useEffect(() => {
    // Redirect if already logged in
    if (isAdminLoggedIn()) {
      navigate("/admin/dashboard");
    }

    // Fetch admin credentials from Firebase
    getAdmin((admin) => {
      setDbAdmin(admin);
    });
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (!username || !password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (!dbAdmin) {
      setError("Database not initialized. Please try again.");
      setLoading(false);
      return;
    }

    // Compare credentials
    if (username === dbAdmin.username && password === dbAdmin.password) {
      setSuccess("Login successful!");
      setAdminSession("authenticated");
      setTimeout(() => {
        setLoading(false);
        navigate("/admin/dashboard");
      }, 500);
    } else {
      setError("Invalid username or password");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="glass-card rounded-2xl p-8">
          <div className="mb-8 text-center">
            <h1 className="font-display text-3xl font-bold gradient-text mb-2">
              Admin Login
            </h1>
            <p className="text-sm text-muted-foreground">
              Access your portfolio dashboard
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm font-medium">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
                className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex items-center gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/30"
              >
                <AlertCircle size={18} className="text-destructive" />
                <span className="text-sm text-destructive">{error}</span>
              </motion.div>
            )}

            {success && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex items-center gap-3 p-4 rounded-lg bg-green-500/10 border border-green-500/30"
              >
                <CheckCircle size={18} className="text-green-500" />
                <span className="text-sm text-green-500">{success}</span>
              </motion.div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 h-10"
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground text-center mt-6">
            Default: admin / admin123
          </p>
        </Card>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
