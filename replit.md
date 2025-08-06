# EVolution Neighborhood Electric Vehicles

## Overview

EVolution is a full-stack web application for a neighborhood electric vehicle (NEV) dealership network. The platform showcases electric vehicles, manages dealership locations across all US states, and provides comprehensive information about eco-friendly transportation solutions. Built with a modern React frontend and Express.js backend, the application serves as both a vehicle catalog and dealership locator system.

## Recent Major Updates (August 2025)
- **Complete Vehicle Inventory Expansion**: Expanded from 8 to 29 complete vehicle models (complete authentic image lineup)
- **Authentic Pricing Integration**: All vehicles now display correct pricing from official price list ($6,695 - $17,995)
- **Authentic Image Implementation**: All vehicle images use authentic uploaded product photography with exact file name matching
- **Complete Series Coverage**: All Evolution series with every model variant:
  - CLASSIC Series: 2 Plus, 2 Pro, 4 Plus, 4 Pro
  - MAVERICK Series: 2+2, 2+2 Plus, 4, 4 Plus, 4+2 Plus, 6, 6 Plus
  - CARRIER Series: 6 Plus, 8 Plus
  - D3 Series: Standard, Lifted
  - RANGER Series: 2+2, 2+2 Plus, 4, 4 Plus, 4+2 Plus, 6, 6 Plus
  - FORESTER Series: 4 Plus, 6 Plus
  - TURFMAN Series: 200, 800, 1000
  - D6 MAX Series: GT4, GT6, XT4, XT6
- **Enhanced Product Specifications**: Detailed specifications for all 29 vehicle models with authentic technical details and imagery

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript running on Vite for fast development and build processes
- **UI Components**: Comprehensive design system using shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom color variables for brand consistency (EVolution blue, green, orange themes)
- **Routing**: Client-side routing using Wouter for lightweight navigation
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Backend Architecture
- **Runtime**: Node.js with Express.js providing RESTful API endpoints
- **Database**: PostgreSQL configured through Drizzle ORM with type-safe schema definitions
- **Development Storage**: In-memory storage implementation for development/demo purposes
- **API Structure**: Resource-based REST endpoints for vehicles, dealerships, and states
- **Middleware**: Request logging, JSON parsing, and error handling middleware

### Database Schema Design
- **Vehicles Table**: Stores vehicle information including specifications, pricing, features, and availability
- **Dealerships Table**: Contains dealer contact information, locations, and geographic coordinates
- **States Table**: US state data with dealer counts and descriptive information
- **Data Relationships**: Dealerships are associated with states, vehicles can be featured across the network

### Development and Build System
- **Build Tool**: Vite for frontend bundling with React plugin and development server
- **TypeScript Configuration**: Shared types between frontend and backend using path aliases
- **Database Migration**: Drizzle Kit for database schema management and migrations
- **Development Features**: Hot module replacement, runtime error overlays, and Replit integration

### SEO and Performance Optimization
- **SEO Components**: Custom SEO head management with structured data support
- **Meta Tags**: Dynamic Open Graph and Twitter Card generation
- **Image Optimization**: Optimized vehicle and location imagery
- **Performance**: Component lazy loading and query optimization strategies

## External Dependencies

### Database and ORM
- **Neon Database**: Serverless PostgreSQL database hosting (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database operations with schema validation (drizzle-orm, drizzle-zod)
- **PostgreSQL**: Primary database system specified in Drizzle configuration

### UI and Design System
- **Radix UI**: Comprehensive primitive components library for accessibility
- **shadcn/ui**: Pre-built component library built on Radix primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography

### Development and Deployment
- **Vite**: Build tool and development server with React support
- **TanStack Query**: Server state management for API interactions
- **React Hook Form**: Form handling with Zod schema validation
- **Wouter**: Lightweight client-side routing

### Third-Party Integrations
- **Replit Platform**: Development environment integration with cartographer and runtime error plugins
- **Unsplash**: Image hosting service for vehicle and location photography
- **Date-fns**: Date manipulation and formatting utilities