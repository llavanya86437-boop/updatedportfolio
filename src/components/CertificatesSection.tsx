import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award } from "lucide-react";
import { getCertificates } from "@/lib/firebaseUtils";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  link?: string;
}

const CertificatesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [certificates, setCertificates] = useState<Certificate[]>([]);

  useEffect(() => {
    getCertificates((data) => {
      const certificatesArray = data
        ? Object.values(data).map((cert: any) => ({
            id: cert.id,
            title: cert.title,
            issuer: cert.issuer,
            date: cert.date,
            link: cert.link,
          }))
        : [];
      setCertificates(certificatesArray);
    });
  }, []);

  return (
    <section id="certificates" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-background to-secondary/5" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold gradient-text inline-block mb-2 sm:mb-3">
            Certifications & Achievements
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
            Professional certifications and recognized achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-card border border-border rounded-lg p-6 hover:shadow-lg hover:border-primary/50 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <Award className="w-8 h-8 text-primary flex-shrink-0" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
                  {certificate.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">{certificate.issuer}</p>
                <p className="text-xs text-muted-foreground mb-4">{certificate.date}</p>
                {certificate.link && (
                  <a
                    href={certificate.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 text-sm font-medium transition-colors"
                  >
                    View Certificate →
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {certificates.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-center py-12"
          >
            <p className="text-muted-foreground">No certificates added yet.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default CertificatesSection;