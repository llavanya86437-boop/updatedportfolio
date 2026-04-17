import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getContact, updateContact } from "@/lib/firebaseUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

const ContactManager = () => {
  const [contact, setContact] = useState({
    email: "",
    phone: "",
    linkedin: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getContact((data) => {
      setContact(data || { email: "", phone: "", linkedin: "" });
    });
  }, []);

  const handleUpdateContact = async () => {
    setLoading(true);
    const result = await updateContact(contact);

    if (result.success) {
      setSuccess("Contact information updated!");
      setTimeout(() => setSuccess(""), 3000);
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="glass-card rounded-2xl p-8 max-w-2xl">
        <h2 className="font-display text-2xl font-bold mb-6">
          Contact Information
        </h2>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="font-medium">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={contact.email}
              onChange={(e) =>
                setContact({ ...contact, email: e.target.value })
              }
              disabled={loading}
              className="bg-muted/50 border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="font-medium">
              Phone Number
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={contact.phone}
              onChange={(e) =>
                setContact({ ...contact, phone: e.target.value })
              }
              disabled={loading}
              className="bg-muted/50 border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="linkedin" className="font-medium">
              LinkedIn Profile
            </Label>
            <Input
              id="linkedin"
              placeholder="linkedin.com/in/yourprofile"
              value={contact.linkedin}
              onChange={(e) =>
                setContact({ ...contact, linkedin: e.target.value })
              }
              disabled={loading}
              className="bg-muted/50 border-border"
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
            onClick={handleUpdateContact}
            disabled={loading}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium w-full"
          >
            {loading ? "Saving..." : "Save Contact Info"}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

export default ContactManager;
