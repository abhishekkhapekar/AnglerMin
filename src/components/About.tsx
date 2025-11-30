import { BookOpen, Code2, TrendingUp, Users } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Step-by-Step Guides",
      description: "Comprehensive setup instructions for local or production environments"
    },
    {
      icon: Code2,
      title: "Architecture Deep Dives",
      description: "Understand how tools work and their real-world use cases"
    },
    {
      icon: TrendingUp,
      title: "Best Practices",
      description: "Learn optimal configuration, scaling, and monitoring techniques"
    },
    {
      icon: Users,
      title: "API References",
      description: "Detailed integration examples and performance comparisons"
    }
  ];

  return (
    <section id="about" className="relative py-32 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full">
            <span className="text-sm font-semibold text-primary">ABOUT AnglerMin</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            One Hub for All Your
            <br />
            <span className="bg-gradient-to-r from-primary to-accent animate-gradient bg-clip-text text-transparent">
              DevOps Documentation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            AnglerMin simplifies learning modern DevOps and integration tools like WSO2, Kafka, and Grafana. 
            No more scattered blogs—get structured, comprehensive guides all in one place.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 bg-card border border-border rounded-2xl hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="relative bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 border border-primary/20 rounded-3xl p-10 md:p-16 text-center">
          <div className="absolute inset-0 bg-grid-pattern opacity-5 rounded-3xl"></div>
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose AnglerMin?
            </h3>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Instead of searching across fragmented blogs and articles, AnglerMin provides a 
              <span className="font-bold text-foreground"> comprehensive and structured guide </span>
              to help developers, architects, and enthusiasts master modern cloud, integration, and analytics ecosystems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
