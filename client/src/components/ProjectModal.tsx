import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, Check } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="project-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold pr-8" data-testid="modal-title">
            {project.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-8">
          <motion.img 
            src={project.image}
            alt={project.title}
            className="w-full h-64 object-cover rounded-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            data-testid="modal-image"
          />
          
          <div>
            <h4 className="text-xl font-semibold mb-4">Description</h4>
            <p className="text-muted-foreground leading-relaxed" data-testid="modal-description">
              {project.fullDescription}
            </p>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-4">Key Features</h4>
            <ul className="space-y-2">
              {project.features.map((feature, index) => (
                <motion.li 
                  key={index}
                  className="flex items-start space-x-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  data-testid={`feature-${index}`}
                >
                  <Check className="text-primary mt-1 h-4 w-4 flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-4">Technologies Used</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge 
                  key={tech}
                  className="bg-primary/20 text-primary"
                  data-testid={`modal-tech-${tech.toLowerCase()}`}
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="flex space-x-4 pt-4">
            <Button asChild className="bg-primary hover:bg-primary/90" data-testid="modal-github">
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <Github className="mr-2 h-4 w-4" />
                View Code
              </a>
            </Button>
            <Button 
              variant="outline" 
              asChild 
              data-testid="modal-demo"
            >
              <a 
                href={project.liveUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Live Demo
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
