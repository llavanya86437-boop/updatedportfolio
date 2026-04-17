import { Github, Linkedin, Mail } from "lucide-react";

const socials = [
  { icon: Mail, href: "mailto:llavanya86437@gmail.com" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/lavanya-r-206729362" },
  { icon: Github, href: "https://github.com/llavanya86437-boop" },
];

const Footer = () => (
  <footer className="py-6 sm:py-8 border-t border-border">
    <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
      <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
        © 2026 <span className="gradient-text font-display font-semibold">Lavanya R</span>. All rights reserved.
      </p>
      <div className="flex items-center gap-2 sm:gap-3">
        {socials.map((s) => (
          <a
            key={s.href}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
          >
            <s.icon size={14} className="sm:w-[16px] sm:h-[16px]" />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
