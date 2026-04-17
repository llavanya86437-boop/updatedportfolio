import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  getCertificates,
  addCertificate,
  updateCertificate,
  deleteCertificate,
} from "@/lib/firebaseUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Trash2, Plus, Save, X } from "lucide-react";

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  link?: string;
}

const CertificatesManager = () => {
  const [certificates, setCertificates] = useState<CertificateItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    issuer: "",
    date: "",
    link: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getCertificates((data) => {
      const certificatesArray = data
        ? Object.values(data).map((cert: any) => ({
            id: cert.id,
            title: cert.title,
            issuer: cert.issuer,
            date: cert.date,
            link: cert.link || "",
          }))
        : [];
      setCertificates(certificatesArray);
    });
  }, []);

  const handleAddCertificate = async () => {
    if (
      !formData.title.trim() ||
      !formData.issuer.trim() ||
      !formData.date.trim()
    ) {
      alert("Please fill in all required fields");
      return;
    }

    setLoading(true);
    const result = await addCertificate(formData);

    if (result.success) {
      setFormData({ title: "", issuer: "", date: "", link: "" });
      setShowForm(false);
      setSuccess("Certificate added!");
      setTimeout(() => setSuccess(""), 2000);
    }
    setLoading(false);
  };

  const handleUpdateCertificate = async () => {
    if (!editingId) return;
    if (
      !formData.title.trim() ||
      !formData.issuer.trim() ||
      !formData.date.trim()
    ) {
      alert("Please fill in all required fields");
      return;
    }

    setLoading(true);
    const result = await updateCertificate(editingId, formData);

    if (result.success) {
      setEditingId(null);
      setFormData({ title: "", issuer: "", date: "", link: "" });
      setSuccess("Certificate updated!");
      setTimeout(() => setSuccess(""), 2000);
    }
    setLoading(false);
  };

  const handleDeleteCertificate = async (id: string) => {
    if (confirm("Are you sure you want to delete this certificate?")) {
      setLoading(true);
      await deleteCertificate(id);
      setSuccess("Certificate deleted!");
      setTimeout(() => setSuccess(""), 2000);
      setLoading(false);
    }
  };

  const handleEdit = (certificate: CertificateItem) => {
    setEditingId(certificate.id);
    setFormData({
      title: certificate.title,
      issuer: certificate.issuer,
      date: certificate.date,
      link: certificate.link || "",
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
            Manage Certificates
          </h2>
          {!showForm && (
            <Button
              onClick={() => setShowForm(true)}
              className="bg-primary hover:bg-primary/90 gap-2"
            >
              <Plus size={16} />
              Add Certificate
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
                  Certificate Title *
                </Label>
                <Input
                  id="title"
                  placeholder="e.g., Python Developer Certification"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="bg-muted/50 border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="issuer" className="font-medium">
                  Issuer *
                </Label>
                <Input
                  id="issuer"
                  placeholder="e.g., Coursera, Udemy, Google"
                  value={formData.issuer}
                  onChange={(e) =>
                    setFormData({ ...formData, issuer: e.target.value })
                  }
                  className="bg-muted/50 border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date" className="font-medium">
                  Date *
                </Label>
                <Input
                  id="date"
                  placeholder="e.g., January 2024"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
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
                      ? handleUpdateCertificate
                      : handleAddCertificate
                  }
                  disabled={loading}
                  className="bg-primary hover:bg-primary/90 gap-2 flex-1"
                >
                  <Save size={16} />
                  {editingId ? "Update" : "Add"} Certificate
                </Button>
                <Button
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setFormData({ title: "", issuer: "", date: "", link: "" });
                  }}
                  variant="outline"
                  className="gap-2"
                >
                  <X size={16} />
                  Cancel
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* List */}
        <div className="space-y-3">
          {certificates.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No certificates added yet.
            </p>
          ) : (
            certificates.map((certificate) => (
              <motion.div
                key={certificate.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-start justify-between p-4 rounded-lg bg-muted/30 border border-border hover:border-primary/40 transition-colors"
              >
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">
                    {certificate.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {certificate.issuer}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {certificate.date}
                  </p>
                  {certificate.link && (
                    <a
                      href={certificate.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline mt-2 inline-block"
                    >
                      View Certificate →
                    </a>
                  )}
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    onClick={() => handleEdit(certificate)}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                  >
                    Edit
                  </Button>
                  <Button
                    onClick={() => handleDeleteCertificate(certificate.id)}
                    variant="outline"
                    size="sm"
                    className="text-destructive hover:text-destructive gap-1"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export default CertificatesManager;
