# BusinessHub Dashboard Application

## Overview

BusinessHub is a comprehensive business management dashboard application built with React and Express.js. It provides a unified interface for managing customer relationships, analytics, content, billing, and real-time monitoring. The application features a modern design with shadcn/ui components and implements a full-stack architecture with PostgreSQL database integration using Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Charts**: Recharts for data visualization

**Component Structure**:
- Modular section-based components (CRM, Analytics, Content, Billing, Real-time)
- Reusable UI components following atomic design principles
- Custom hooks for mobile responsiveness and toast notifications

### Backend Architecture

**Framework**: Express.js with TypeScript
- **API Design**: RESTful API with proper error handling and logging middleware
- **Development Setup**: Hot reload with Vite middleware integration
- **Storage Layer**: Abstracted storage interface supporting both memory and database implementations
- **Request Handling**: JSON parsing, URL encoding, and custom logging for API endpoints

**Key Features**:
- Centralized route registration system
- Request/response logging with duration tracking
- Error handling middleware with proper HTTP status codes
- Development-specific Vite integration for seamless full-stack development

### Data Storage Solutions

**Database**: PostgreSQL with Drizzle ORM
- **Schema Management**: Type-safe schema definitions with Zod validation
- **Migration System**: Drizzle Kit for database migrations
- **Connection**: Neon Database serverless PostgreSQL integration
- **Fallback Storage**: In-memory storage implementation for development/testing

**Data Models**:
- Users with role-based access
- Customers with CRM functionality
- Subscriptions for billing management
- Activities for audit logging
- Content files for media management

### Authentication and Authorization

**Current Implementation**: Basic user management with role-based access
- User authentication with username/password
- Role-based permissions (admin, user)
- Session-based authentication pattern ready for implementation

**Prepared for Enhancement**: The storage interface and user model support expanding to more sophisticated authentication systems.

### External Dependencies

**Core Framework Dependencies**:
- React ecosystem (React Query, React Hook Form, Wouter)
- Express.js with TypeScript support
- Drizzle ORM with PostgreSQL driver

**UI and Styling**:
- Radix UI component primitives
- Tailwind CSS for styling
- Lucide React for icons
- shadcn/ui component system

**Database and Storage**:
- @neondatabase/serverless for PostgreSQL connection
- Drizzle ORM for type-safe database operations
- connect-pg-simple for session storage (configured but not actively used)

**Development Tools**:
- Vite for build tooling and development server
- TypeScript for type safety
- ESBuild for production builds
- TSX for development server execution

**Utilities and Helpers**:
- date-fns for date manipulation
- clsx and class-variance-authority for conditional styling
- Recharts for data visualization
- Various Radix UI primitives for accessible components

The application is designed to be easily deployable to various platforms with environment-based configuration and supports both development and production environments with appropriate tooling for each.