# Alex Chen Portfolio Website

## Overview

A modern, production-ready portfolio website built with React, Vite, and TypeScript. Features a full-stack architecture with an Express.js backend, PostgreSQL database integration, and a React frontend showcasing a developer's skills, projects, and experience. The site includes interactive 3D animations, theme switching, responsive design, and a contact form system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript for type safety and modern component development
- **Build Tool**: Vite for fast development and optimized production builds
- **Styling**: Tailwind CSS with custom CSS variables for consistent theming
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks and context for local state, TanStack Query for server state
- **Animations**: Framer Motion for smooth page transitions and component animations
- **3D Graphics**: Three.js with React Three Fiber for animated background elements

**Component Structure**:
- Page components (Home, About, Projects, Contact) for main sections
- Reusable UI components (Navigation, ProjectCard, ContactForm, etc.)
- Custom hooks for theme management and responsive design
- Animated components for enhanced user experience

### Backend Architecture

**Server Framework**: Express.js with TypeScript
- **Development**: Hot reload with Vite middleware integration
- **Production**: Compiled with esbuild for optimal performance
- **Middleware**: JSON parsing, CORS handling, error management
- **Logging**: Custom request/response logging for API endpoints

**Storage Layer**:
- **Interface**: Abstract storage interface for flexible data persistence
- **Implementation**: In-memory storage for development with user management
- **Database Ready**: Configured for PostgreSQL with Drizzle ORM

### Data Storage Solutions

**Database**: PostgreSQL with Drizzle ORM
- **Schema Management**: Type-safe schema definitions with Drizzle
- **Migrations**: Automated database migrations with Drizzle Kit
- **Connection**: Neon serverless PostgreSQL for production
- **Validation**: Zod schemas for runtime type validation

**Data Models**:
- User management system with authentication ready structure
- Extensible schema for portfolio content management

### Authentication and Authorization

**Preparation**: User schema with authentication foundations
- **Session Management**: Express session configuration ready
- **Password Security**: Structure for hashed password storage
- **User Management**: CRUD operations for user accounts

### Theme and Styling System

**Design System**: Comprehensive theme management with CSS variables
- **Dark/Light Mode**: Persistent theme switching with localStorage
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Variants**: Class variance authority for consistent styling
- **Glassmorphism**: Modern design aesthetic with backdrop blur effects

### Performance Optimizations

**Build Optimization**: 
- Code splitting with Vite
- Asset optimization and lazy loading
- Production bundle optimization

**Runtime Performance**:
- Intersection Observer for scroll-based animations
- Efficient re-rendering with React optimization patterns
- Minimal bundle size with tree-shaking

## External Dependencies

### Core Framework Dependencies
- **React 18**: Modern React with concurrent features
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire application
- **Express.js**: Backend server framework

### Database and ORM
- **@neondatabase/serverless**: PostgreSQL connection for Neon cloud database
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database migration and schema management tools

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **@radix-ui/***: Accessible UI component primitives
- **class-variance-authority**: Type-safe CSS class variants
- **clsx**: Utility for conditional CSS classes
- **Framer Motion**: Animation library for React

### Form Handling and Validation
- **react-hook-form**: Performant form library
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation and parsing

### State Management and Data Fetching
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight routing for React

### Development and Build Tools
- **@replit/vite-plugin-***: Replit-specific development enhancements
- **esbuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind integration

### 3D Graphics and Animations
- **Three.js ecosystem**: 3D graphics rendering
- **React Three Fiber**: React integration for Three.js
- **Lottie animations**: Lightweight animation support

### Additional Utilities
- **date-fns**: Date manipulation and formatting
- **lucide-react**: Modern icon library
- **embla-carousel-react**: Carousel component for project galleries