import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-accent" />
          <span className="font-display text-lg font-bold">Xyzon LMS</span>
        </div>
        <div className="flex gap-6 text-sm text-primary-foreground/70">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <Link to="/login" className="hover:text-accent transition-colors">Login</Link>
        </div>
        <p className="text-sm text-primary-foreground/50">
          © 2026 Xyzon LMS. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
