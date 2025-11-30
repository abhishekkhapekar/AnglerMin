import { FileText, Play } from "lucide-react";

interface ToolCardProps {
  name: string;
  description: string;
  logo?: string;
  logoImage?: string;
  color: string;
}

const ToolCard = ({ name, description, logo, logoImage, color }: ToolCardProps) => {
  return (
    <div className="group relative bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300">
      <div className="flex flex-col items-center gap-6">
        <div
          className="w-20 h-20 rounded-xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300 overflow-hidden"
          style={{
            backgroundColor: `${color}20`,
            boxShadow: `0 4px 14px ${color}30`
          }}
        >
          {logoImage ? (
            <img
              src={logoImage}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            logo
          )}
        </div>
        
        <div className="text-center">
          <h3 className="text-xl font-bold mb-2">{name}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
        
        <div className="flex gap-3 w-full">
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-all">
            <FileText className="w-4 h-4" />
            <span>Docs</span>
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-secondary text-secondary-foreground rounded-xl font-medium hover:bg-secondary/80 transition-all">
            <Play className="w-4 h-4" />
            <span>Video</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ToolCard;
