import logo from "@/assets/logo.png";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-secondary/30 border-t border-border py-16 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src={logo} alt="AnglerMin Logo" className="h-10 w-auto" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                AnglerMin
              </span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed max-w-sm">
              Your centralized open-source documentation resource for modern DevOps and integration tools.
            </p>
            {/* <div className="flex gap-3">
              <a href="#" className="p-3 bg-card border border-border rounded-xl hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-card border border-border rounded-xl hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-card border border-border rounded-xl hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-card border border-border rounded-xl hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div> */}
          </div>

          <div>
            <h4 className="font-bold mb-5 text-sm uppercase tracking-wider">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Documentation</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Tutorials</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">API Reference</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Community</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-5 text-sm uppercase tracking-wider">About</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">About AnglerMin</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contribute</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">License</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} AnglerMin. Open-source documentation hub for the community.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
