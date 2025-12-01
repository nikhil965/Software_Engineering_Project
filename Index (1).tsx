import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Wind, Heart, Activity, Shield, TrendingDown, MapPin, Menu, Mail, Users, Target, Award } from "lucide-react";
import { useState } from "react";

const Index = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wind className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-foreground">Breath Safe</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-6">
              <button onClick={() => scrollToSection("home")} className="text-foreground hover:text-primary transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection("features")} className="text-foreground hover:text-primary transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection("about")} className="text-foreground hover:text-primary transition-colors">
                About
              </button>
              <button onClick={() => scrollToSection("team")} className="text-foreground hover:text-primary transition-colors">
                Team
              </button>
              <button onClick={() => scrollToSection("contact")} className="text-foreground hover:text-primary transition-colors">
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-foreground"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-3">
              <button onClick={() => scrollToSection("home")} className="text-foreground hover:text-primary transition-colors text-left">
                Home
              </button>
              <button onClick={() => scrollToSection("features")} className="text-foreground hover:text-primary transition-colors text-left">
                Features
              </button>
              <button onClick={() => scrollToSection("about")} className="text-foreground hover:text-primary transition-colors text-left">
                About
              </button>
              <button onClick={() => scrollToSection("team")} className="text-foreground hover:text-primary transition-colors text-left">
                Team
              </button>
              <button onClick={() => scrollToSection("contact")} className="text-foreground hover:text-primary transition-colors text-left">
                Contact
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden px-6 py-32 lg:py-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background animate-fade-in" />
        
        <div className="container relative mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center">
            <div className="mb-8 rounded-full bg-primary/10 p-6 shadow-glow animate-float">
              <Wind className="h-16 w-16 text-primary" />
            </div>

            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground lg:text-7xl animate-fade-up">
              Breathe Safe
              <span className="block mt-2 bg-gradient-primary bg-clip-text text-transparent">
                Live Better
              </span>
            </h1>

            <p className="mb-10 max-w-2xl text-lg text-muted-foreground lg:text-xl animate-fade-up [animation-delay:200ms]">
              Monitor your city's air quality in real-time. Get instant AQI updates, 
              track pollutants, and receive health advisories to protect your loved ones.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up [animation-delay:400ms]">
              <Button 
                size="lg" 
                onClick={() => scrollToSection("features")}
                className="bg-gradient-primary shadow-glow hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <MapPin className="mr-2 h-5 w-5" />
                Explore Features
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => scrollToSection("about")}
                className="border-primary/30 hover:bg-primary/5"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-20 bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl">
              Why Choose Breath Safe?
            </h2>
            <p className="text-muted-foreground lg:text-lg">
              Comprehensive air quality monitoring at your fingertips
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="group p-6 transition-all duration-300 hover:shadow-glow hover:-translate-y-2 border-border/50 bg-card/80 backdrop-blur-sm">
              <div className="mb-4 rounded-lg bg-primary/10 p-3 w-fit group-hover:bg-primary/20 transition-colors">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Real-Time AQI
              </h3>
              <p className="text-muted-foreground">
                Get instant updates on air quality levels in your area with our advanced monitoring system.
              </p>
            </Card>

            <Card className="group p-6 transition-all duration-300 hover:shadow-glow hover:-translate-y-2 border-border/50 bg-card/80 backdrop-blur-sm">
              <div className="mb-4 rounded-lg bg-accent/10 p-3 w-fit group-hover:bg-accent/20 transition-colors">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Health Advisories
              </h3>
              <p className="text-muted-foreground">
                Receive personalized recommendations based on current pollution levels and your health profile.
              </p>
            </Card>

            <Card className="group p-6 transition-all duration-300 hover:shadow-glow hover:-translate-y-2 border-border/50 bg-card/80 backdrop-blur-sm">
              <div className="mb-4 rounded-lg bg-secondary/10 p-3 w-fit group-hover:bg-secondary/20 transition-colors">
                <TrendingDown className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Pollutant Tracking
              </h3>
              <p className="text-muted-foreground">
                Track PM2.5, PM10, CO2, and other harmful pollutants with detailed analytics and trends.
              </p>
            </Card>

            <Card className="group p-6 transition-all duration-300 hover:shadow-glow hover:-translate-y-2 border-border/50 bg-card/80 backdrop-blur-sm">
              <div className="mb-4 rounded-lg bg-primary/10 p-3 w-fit group-hover:bg-primary/20 transition-colors">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Location Based
              </h3>
              <p className="text-muted-foreground">
                Monitor air quality for multiple locations and receive alerts for your saved places.
              </p>
            </Card>

            <Card className="group p-6 transition-all duration-300 hover:shadow-glow hover:-translate-y-2 border-border/50 bg-card/80 backdrop-blur-sm">
              <div className="mb-4 rounded-lg bg-accent/10 p-3 w-fit group-hover:bg-accent/20 transition-colors">
                <Heart className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Family Safety
              </h3>
              <p className="text-muted-foreground">
                Special alerts for vulnerable groups including children, elderly, and those with respiratory conditions.
              </p>
            </Card>

            <Card className="group p-6 transition-all duration-300 hover:shadow-glow hover:-translate-y-2 border-border/50 bg-card/80 backdrop-blur-sm">
              <div className="mb-4 rounded-lg bg-secondary/10 p-3 w-fit group-hover:bg-secondary/20 transition-colors">
                <TrendingDown className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Historical Data
              </h3>
              <p className="text-muted-foreground">
                Access historical trends and patterns to understand long-term air quality changes.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20 bg-gradient-to-b from-background/50 to-background">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl">
              About Breath Safe
            </h2>
            <p className="text-muted-foreground lg:text-lg">
              Our mission to create healthier cities
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8 border-border/50 bg-card/80 backdrop-blur-sm">
              <Target className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-semibold mb-4 text-card-foreground">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower individuals and communities with accurate, real-time air quality data, 
                enabling informed decisions that protect health and promote environmental awareness.
              </p>
            </Card>

            <Card className="p-8 border-border/50 bg-card/80 backdrop-blur-sm">
              <Award className="h-12 w-12 text-accent mb-4" />
              <h3 className="text-2xl font-semibold mb-4 text-card-foreground">Why It Matters</h3>
              <p className="text-muted-foreground leading-relaxed">
                Air pollution causes over 7 million premature deaths annually. By providing accessible 
                monitoring tools, we help people take proactive steps to protect their health.
              </p>
            </Card>
          </div>

          <Card className="p-8 border-border/50 bg-card/80 backdrop-blur-sm">
            <h3 className="text-2xl font-semibold mb-4 text-card-foreground">The Problem</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Air pollution is one of the greatest environmental health threats of our time. Many people are 
              unaware of the quality of air they breathe daily, exposing themselves and their families to 
              harmful pollutants without realizing it.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Breath Safe addresses this by providing real-time, location-specific air quality data with 
              actionable health recommendations, making air quality monitoring accessible to everyone.
            </p>
          </Card>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="px-6 py-20 bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl">
              Our Team
            </h2>
            <p className="text-muted-foreground lg:text-lg">
              College project by dedicated students
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="p-8 text-center border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-glow transition-shadow">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Project Lead</h3>
              <p className="text-muted-foreground">System Architecture & Design</p>
            </Card>

            <Card className="p-8 text-center border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-glow transition-shadow">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Developer</h3>
              <p className="text-muted-foreground">Frontend & Backend Development</p>
            </Card>

            <Card className="p-8 text-center border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-glow transition-shadow">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Researcher</h3>
              <p className="text-muted-foreground">Data Analysis & Documentation</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-20 bg-gradient-to-b from-background/50 to-background">
        <div className="container mx-auto max-w-2xl text-center">
          <Mail className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl">
            Get In Touch
          </h2>
          <p className="text-muted-foreground lg:text-lg mb-8">
            Have questions about our project? We'd love to hear from you!
          </p>
          <Card className="p-8 border-border/50 bg-card/80 backdrop-blur-sm">
            <div className="space-y-4 text-left">
              <div>
                <h3 className="font-semibold text-card-foreground mb-2">Email</h3>
                <p className="text-muted-foreground">breathsafe.project@college.edu</p>
              </div>
              <div>
                <h3 className="font-semibold text-card-foreground mb-2">Institution</h3>
                <p className="text-muted-foreground">Your College Name</p>
              </div>
              <div>
                <h3 className="font-semibold text-card-foreground mb-2">Department</h3>
                <p className="text-muted-foreground">Computer Science / Environmental Studies</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Wind className="h-5 w-5 text-primary" />
              <span className="font-semibold text-foreground">Breath Safe</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Breath Safe - College Project. All rights reserved.
            </p>
            <div className="flex gap-6">
              <button 
                onClick={() => scrollToSection("about")}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("features")}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
