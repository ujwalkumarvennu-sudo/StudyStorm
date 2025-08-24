# Study Storm

## Overview

Study Storm is a comprehensive exam preparation platform that combines multiple learning tools into a unified web application. Built as a full-stack application, it provides students with mind mapping, flashcards, quick notes, and quiz functionalities to enhance their study experience. The application features a modern dark theme with yellow accent colors and is designed to be the "ultimate exam preparation companion."

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS
- **State Management**: TanStack Query (React Query) for server state management
- **Styling**: Tailwind CSS with custom CSS variables for theming and Poppins font family

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with `/api` prefix for all endpoints
- **Development Server**: Vite middleware integration for hot module replacement
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

### Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless database
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Temporary Storage**: In-memory storage implementation for development (MemStorage class)

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User Schema**: Basic user model with username/password authentication
- **Validation**: Zod schema validation for input validation and type safety

### External Dependencies
- **Database**: Neon PostgreSQL serverless database
- **Development**: Replit integration with custom vite plugins for development environment
- **UI Components**: Extensive Radix UI component library for accessible components
- **Form Handling**: React Hook Form with resolvers for form validation
- **Date Management**: date-fns for date manipulation
- **Icons**: Lucide React for consistent iconography
- **Utilities**: clsx and tailwind-merge for conditional styling

The application follows a monorepo structure with shared TypeScript types and schemas between client and server, ensuring type safety across the full stack. The development setup includes comprehensive tooling for TypeScript checking, database migrations, and both development and production builds.