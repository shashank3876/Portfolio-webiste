export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  technologies: string[];
  categories: string[];
  githubUrl: string;
  liveUrl: string;
  features: string[];
}

export const projects: Project[] = [
  {
    id: "1",
    title: "E-commerce Analytics Dashboard",
    description: "Real-time analytics dashboard for e-commerce platforms built with React, Node.js, and PostgreSQL. Features include sales tracking, user behavior analysis, and automated reporting.",
    fullDescription: "A comprehensive analytics dashboard for e-commerce platforms built with React, Node.js, and PostgreSQL. This application provides real-time insights into sales performance, user behavior, and business metrics.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400",
    technologies: ["React", "Node.js", "PostgreSQL", "Chart.js"],
    categories: ["react", "fullstack"],
    githubUrl: "https://github.com/alexchen/ecommerce-dashboard",
    liveUrl: "https://ecommerce-dashboard-demo.com",
    features: [
      "Real-time sales tracking and reporting",
      "Advanced user behavior analytics", 
      "Automated report generation",
      "Interactive data visualizations",
      "Multi-store support",
      "Custom dashboard widgets"
    ]
  },
  {
    id: "2", 
    title: "Crypto Trading Platform",
    description: "High-performance cryptocurrency trading platform built with Go microservices. Features real-time price feeds, order matching engine, and secure wallet integration.",
    fullDescription: "High-performance cryptocurrency trading platform built with Go microservices architecture. Features include real-time price feeds, advanced order matching engine, and secure wallet integration.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400",
    technologies: ["Go", "Redis", "WebSocket", "Docker"],
    categories: ["golang", "blockchain"],
    githubUrl: "https://github.com/alexchen/crypto-trading",
    liveUrl: "https://crypto-platform-demo.com",
    features: [
      "Real-time price feeds from multiple exchanges",
      "High-frequency order matching engine",
      "Secure multi-signature wallet integration",
      "Advanced trading algorithms",
      "Risk management tools", 
      "Compliance and audit trails"
    ]
  },
  {
    id: "3",
    title: "Social Media Platform", 
    description: "Modern social media platform with real-time messaging, content sharing, and advanced privacy controls. Built with React, Node.js, and Socket.io for real-time features.",
    fullDescription: "Modern social media platform with real-time messaging, content sharing, and advanced privacy controls. Built with React, Node.js, and Socket.io for seamless real-time communication.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400",
    technologies: ["React", "Socket.io", "MongoDB", "AWS S3"],
    categories: ["react", "fullstack"],
    githubUrl: "https://github.com/alexchen/social-platform",
    liveUrl: "https://social-platform-demo.com", 
    features: [
      "Real-time messaging and notifications",
      "Content sharing with media support",
      "Advanced privacy and security controls",
      "Social network analytics",
      "Mobile-responsive design",
      "Content moderation tools"
    ]
  },
  {
    id: "4",
    title: "DevOps Monitoring Tool",
    description: "Comprehensive monitoring and alerting system for microservices infrastructure. Built with Go for high performance and includes custom metrics collection and visualization.",
    fullDescription: "Comprehensive monitoring and alerting system for microservices infrastructure. Built with Go for high performance and includes custom metrics collection, visualization, and intelligent alerting.",
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400",
    technologies: ["Go", "Prometheus", "Grafana", "Kubernetes"],
    categories: ["golang", "fullstack"],
    githubUrl: "https://github.com/alexchen/devops-monitoring",
    liveUrl: "https://monitoring-tool-demo.com",
    features: [
      "Custom metrics collection and aggregation", 
      "Real-time infrastructure monitoring",
      "Intelligent alerting and notification",
      "Performance bottleneck detection",
      "Automated scaling recommendations",
      "Integration with CI/CD pipelines"
    ]
  }
];
