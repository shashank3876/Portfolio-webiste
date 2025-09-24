import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}

export function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
      data-testid={`project-card-${project.id}`}
    >
      <Card className="card-glass overflow-hidden group cursor-pointer h-full">
        <div className="relative overflow-hidden">
          <img 
            src={project.image}
            alt={project.title}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            data-testid={`project-image-${project.id}`}
          />
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-2" data-testid={`project-title-${project.id}`}>
            {project.title}
          </h3>
          <p className="text-muted-foreground mb-4 text-sm" data-testid={`project-description-${project.id}`}>
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.map((tech) => (
              <Badge 
                key={tech} 
                variant="secondary"
                className="bg-primary/20 text-primary text-xs"
                data-testid={`project-tech-${tech.toLowerCase()}`}
              >
                {tech}
              </Badge>
            ))}
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex space-x-3">
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-muted-foreground hover:text-primary p-2"
                data-testid={`project-github-${project.id}`}
              >
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code`}
                >
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-muted-foreground hover:text-primary p-2"
                data-testid={`project-demo-${project.id}`}
              >
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} live demo`}
                >
                  <ExternalLink className="h-5 w-5" />
                </a>
              </Button>
            </div>
            <Button
              variant="link"
              onClick={() => onViewDetails(project)}
              className="text-primary hover:text-primary/80 text-sm font-medium p-0"
              data-testid={`project-details-${project.id}`}
            >
              View Details →
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
