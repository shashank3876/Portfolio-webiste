import { motion } from "framer-motion";
import { Download, MapPin, Clock, Mail } from "lucide-react";
import { SkillBar } from "@/components/SkillBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function About() {
  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "TechCorp Inc.",
      period: "2022 - Present",
      description: "Leading development of microservices architecture serving 1M+ users"
    },
    {
      title: "Full Stack Developer", 
      company: "StartupXYZ",
      period: "2020 - 2022",
      description: "Built and scaled web applications from MVP to production"
    },
    {
      title: "Frontend Developer",
      company: "WebStudio", 
      period: "2019 - 2020",
      description: "Developed responsive web applications with React and TypeScript"
    }
  ];

  const skills = [
    { name: "React & TypeScript", percentage: 95 },
    { name: "Node.js & Express", percentage: 90 },
    { name: "Go & Microservices", percentage: 85 },
    { name: "Docker & AWS", percentage: 80 },
    { name: "PostgreSQL & MongoDB", percentage: 88 }
  ];

  return (
    <section id="about" className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="about-title">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground">Get to know me better</p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Bio Section */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="card-glass p-8">
              <h3 className="text-2xl font-semibold mb-6">My Story</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed" data-testid="bio-content">
                <p>
                  I'm a passionate full-stack developer with 5+ years of experience building web applications 
                  that users love. My journey started with a Computer Science degree, but my real education 
                  came from countless hours of coding, learning, and building.
                </p>
                <p>
                  I specialize in React, Node.js, and Go, but I'm always exploring new technologies. 
                  When I'm not coding, you'll find me contributing to open source projects, writing technical 
                  blog posts, or hiking in the mountains.
                </p>
                <p>
                  I believe in writing clean, maintainable code and creating exceptional user experiences. 
                  Every project is an opportunity to learn something new and push the boundaries of what's possible.
                </p>
              </div>
              
              <div className="mt-8">
                <Button asChild data-testid="download-resume">
                  <a href="/resume.pdf" download className="inline-flex items-center">
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </a>
                </Button>
              </div>
            </Card>
          </motion.div>
          
          {/* Skills & Experience */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Experience Timeline */}
            <Card className="card-glass p-8">
              <h3 className="text-2xl font-semibold mb-6">Experience</h3>
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start space-x-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    data-testid={`experience-${index}`}
                  >
                    <div className="w-3 h-3 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold">{exp.title}</h4>
                      <p className="text-primary text-sm mb-1">{exp.company} • {exp.period}</p>
                      <p className="text-muted-foreground text-sm">{exp.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
            
            {/* Skills */}
            <Card className="card-glass p-8">
              <h3 className="text-2xl font-semibold mb-6">Skills & Technologies</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <SkillBar 
                    key={skill.name}
                    skill={skill.name}
                    percentage={skill.percentage}
                    delay={index * 0.2}
                  />
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
