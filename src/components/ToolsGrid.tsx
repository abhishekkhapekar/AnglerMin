import ToolCard from "./ToolCard";

const ToolsGrid = () => {
  const tools = [
    {
      name: "WSO2",
      description: "Enterprise integration and API management platform",
      logoImage: "https://cdn.builder.io/api/v1/image/assets%2F3f0a0d919d2d48aa8b6ed87a5a9d63d7%2F89c53ab2b9344730af0da993b9065c1b?format=webp&width=800",
      color: "#FF7300"
    },
    {
      name: "Apache Kafka",
      description: "Distributed event streaming platform",
      logoImage: "https://cdn.builder.io/api/v1/image/assets%2F3f0a0d919d2d48aa8b6ed87a5a9d63d7%2F698f15d02cf74f748c5ba500336bccdd?format=webp&width=800",
      color: "#231F20"
    },
    {
      name: "Keycloak",
      description: "The open source identity and access management solution",
      logoImage: "https://cdn.builder.io/api/v1/image/assets%2F3f0a0d919d2d48aa8b6ed87a5a9d63d7%2Fcbc8981dac924d7796e61b6ee3c30322?format=webp&width=800",
      color: "#F46800"
    }
    ,
    {
      name: "Apache Camel",
      description: "Integration framework that helps connect different systems, applications, and data sources",
      logoImage: "https://cdn.builder.io/api/v1/image/assets%2F3f0a0d919d2d48aa8b6ed87a5a9d63d7%2F9abeeeb9d3cf45dfb7139fe725fb85cd?format=webp&width=800",
      color: "#326CE5"
    }
    
  ];

  return (
    <section id="tools" className="relative py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Explore <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Popular Tools</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Comprehensive documentation and video tutorials for the most widely-used DevOps and integration tools
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <ToolCard key={index} {...tool} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsGrid;
