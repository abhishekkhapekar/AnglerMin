import logo from "@/assets/logo.png";
import { Menu, Github } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="AnglerMin Logo" className="h-10 w-auto" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AnglerMin
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#tools" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Tools
            </a>
            {/* <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Documentation
            </a> */}
          </nav>

          <button className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
