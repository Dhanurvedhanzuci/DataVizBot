# Overview

CreativeData is a comprehensive analytics platform designed for creative professionals to upload, analyze, and visualize various data types including audio, video, and CSV files. The application provides AI-powered chat assistance for data analysis, real-time dashboard visualization with charts, and session-based authentication through Replit's OAuth system. Built as a full-stack web application, it combines modern React frontend with Express backend and PostgreSQL database storage.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack React Query for server state management with optimistic updates
- **Routing**: Wouter for lightweight client-side routing
- **Theme Support**: Custom theme provider with light/dark mode toggle using CSS variables

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **Architecture Pattern**: RESTful API with route-based organization
- **Middleware Stack**: Express JSON parsing, CORS handling, and request logging
- **Error Handling**: Centralized error middleware with structured error responses
- **Development Tools**: Hot module replacement via Vite integration in development mode

## Database Layer
- **Primary Database**: PostgreSQL with Neon serverless connection pooling
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema Design**: Normalized relational schema with proper foreign key relationships
- **Tables**: Users, data files, analyses, visualizations, chat conversations, and sessions
- **Migrations**: Drizzle Kit for database schema versioning and deployment

## Authentication & Authorization
- **Authentication Provider**: Replit OpenID Connect (OIDC) integration
- **Session Management**: Express-session with PostgreSQL session store (connect-pg-simple)
- **Security**: HTTP-only secure cookies with session timeout and CSRF protection
- **Authorization**: Role-based access with user context attached to all protected routes

## Data Processing Pipeline
- **File Upload**: Multi-format support (audio, video, CSV) with metadata extraction
- **Status Tracking**: Asynchronous processing with real-time status updates
- **Storage**: File system storage with database metadata tracking
- **Analysis Engine**: Pluggable analysis modules for different file types

## Real-time Features
- **Dashboard Updates**: Polling-based refresh for statistics and file status
- **Chat Integration**: AI-powered conversational interface for data insights
- **Visualization Engine**: Chart.js integration for dynamic data visualization

## Development Environment
- **Replit Integration**: Custom Vite plugins for Replit-specific development features
- **Hot Reloading**: Full-stack hot module replacement during development
- **TypeScript**: Strict type checking across frontend, backend, and shared schemas
- **Path Aliases**: Organized imports with @ prefixes for clean code organization

# External Dependencies

## Core Technologies
- **Database**: Neon PostgreSQL serverless database with connection pooling
- **Authentication**: Replit OpenID Connect (OIDC) for user authentication
- **File Storage**: Local filesystem storage with metadata in PostgreSQL

## Frontend Libraries
- **UI Components**: Radix UI primitives for accessible component foundation
- **Styling**: Tailwind CSS with custom design system and CSS variables
- **Charts**: Chart.js via CDN for data visualization
- **Date Handling**: date-fns for date formatting and manipulation
- **Form Management**: React Hook Form with Zod validation schemas

## Backend Services
- **Session Storage**: connect-pg-simple for PostgreSQL-backed sessions
- **WebSocket Support**: ws library for Neon database WebSocket connections
- **Development**: tsx for TypeScript execution and esbuild for production builds

## Build & Development Tools
- **Build Tool**: Vite with React plugin and TypeScript support
- **Code Quality**: ESLint and TypeScript strict mode for code quality
- **Replit Platform**: Integration with Replit's development environment and deployment