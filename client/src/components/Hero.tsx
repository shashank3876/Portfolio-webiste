import { motion } from "framer-motion";
import { ChevronDown, Code, Mail } from "lucide-react";
import { AnimatedBackground } from "./AnimatedBackground";
import { TypewriterText } from "./TypewriterText";
import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const typewriterTexts = [
    "Full Stack Developer",
    "React & Go Enthusiast", 
    "Open Source Contributor",
    "Problem Solver"
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden hero-bg">
      <AnimatedBackground />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=400" 
              alt="Alex Chen - Full Stack Developer" 
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full mx-auto mb-8 border-4 border-primary shadow-2xl object-cover"
              data-testid="profile-photo"
            />
          </motion.div>
          
          <motion.h1
            className="text-4xl sm:text-6xl lg:text-7xl font-bold"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            data-testid="hero-title"
          >
            Hi, I'm <span className="text-primary">Alex Chen</span>
          </motion.h1>
          
          <motion.div
            className="h-16 flex items-center justify-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground font-mono">
              <TypewriterText texts={typewriterTexts} />
            </p>
          </motion.div>
          
          <motion.p
            className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            data-testid="hero-description"
          >
            I build scalable web applications with modern technologies like React, Node.js, and Go. 
            Passionate about clean code and exceptional user experiences.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transform hover:scale-105 transition-all duration-200 shadow-lg"
              data-testid="button-view-projects"
            >
              <Code className="mr-2 h-5 w-5" />
              View Projects
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center px-8 py-4 border border-border bg-background text-foreground font-semibold hover:bg-accent transform hover:scale-105 transition-all duration-200"
              data-testid="button-contact"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <ChevronDown className="text-muted-foreground text-xl animate-bounce" data-testid="scroll-indicator" />
      </motion.div>
    </section>
  );
}
