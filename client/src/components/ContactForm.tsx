import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { LottieAnimation, loadingAnimation, successAnimation } from "./LottieAnimation";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Demo mode - simulate API call with delay
      const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
      
      if (formspreeEndpoint && formspreeEndpoint !== "https://formspree.io/f/your-form-id") {
        // Real Formspree endpoint exists
        const response = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          setIsSuccess(true);
          setFormData({ name: "", email: "", subject: "", message: "" });
          toast({
            title: "Message sent successfully!",
            description: "Thank you for your message. I'll get back to you soon.",
          });
          
          setTimeout(() => setIsSuccess(false), 3000);
        } else {
          throw new Error("Failed to send message");
        }
      } else {
        // Demo mode - simulate successful submission
        await new Promise(resolve => setTimeout(resolve, 2000)); // Show loading for 2 seconds
        
        setIsSuccess(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        toast({
          title: "Demo mode: Message sent successfully!",
          description: "This is a demo. Configure VITE_FORMSPREE_ENDPOINT for real email sending.",
        });
        
        setTimeout(() => setIsSuccess(false), 3000);
      }
    } catch (error) {
      toast({
        title: "Failed to send message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="card-glass p-8" data-testid="contact-form">
      <h3 className="text-2xl font-semibold mb-6">Send me a message</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Label htmlFor="name" className="block text-sm font-medium mb-2">
            Name *
          </Label>
          <Input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full"
            placeholder="Your full name"
            data-testid="input-name"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Label htmlFor="email" className="block text-sm font-medium mb-2">
            Email *
          </Label>
          <Input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full"
            placeholder="your.email@example.com"
            data-testid="input-email"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Label htmlFor="subject" className="block text-sm font-medium mb-2">
            Subject *
          </Label>
          <Input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full"
            placeholder="What's this about?"
            data-testid="input-subject"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Label htmlFor="message" className="block text-sm font-medium mb-2">
            Message *
          </Label>
          <Textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full resize-none"
            placeholder="Tell me about your project or just say hi!"
            data-testid="textarea-message"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full font-semibold transition-all duration-200 ${
              isSuccess ? "bg-green-600 hover:bg-green-700" : ""
            }`}
            data-testid="button-submit"
          >
            {isSubmitting ? (
              <>
                <LottieAnimation 
                  animationData={loadingAnimation} 
                  className="mr-2 w-4 h-4" 
                  loop={true} 
                />
                Sending...
              </>
            ) : isSuccess ? (
              <>
                <LottieAnimation 
                  animationData={successAnimation} 
                  className="mr-2 w-4 h-4" 
                  loop={false} 
                />
                Sent Successfully!
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </>
            )}
          </Button>
        </motion.div>
      </form>
    </Card>
  );
}
