import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ToolsGrid from "@/components/ToolsGrid";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <ToolsGrid />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
