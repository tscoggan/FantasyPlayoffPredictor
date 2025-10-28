# Yahoo Fantasy Football Playoff Calculator

## Overview

A web application that calculates playoff probabilities for Yahoo Fantasy Football leagues using Monte Carlo simulations. The app connects to Yahoo's Fantasy Sports API to fetch league data, runs statistical simulations on remaining games, and presents playoff chances through interactive visualizations. Users can see clinching scenarios, magic numbers, and detailed probability breakdowns for each team in their league.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

### October 28, 2025
- **Fixed playoff team count detection**: Now correctly reads `num_playoff_teams` from Yahoo league settings instead of assuming 6 teams
- **Upgraded Monte Carlo simulation**: Replaced 50/50 coin flip with team strength-based predictions using win percentage and points differential
- **Implemented token refresh**: Added automatic OAuth token refresh to prevent session expiration during long-running sessions
- **Fixed Replit redirect URI**: Configured OAuth to use actual Replit domain instead of localhost
- **Added setup helper endpoint**: Created `/api/auth/setup-info` to help users configure Yahoo OAuth credentials
- **Created SETUP.md**: Comprehensive guide for Yahoo Developer app configuration

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Components**: Shadcn UI library built on Radix UI primitives with Tailwind CSS for styling
- Component system follows the "New York" style variant
- Custom design system with Material Design influence optimized for sports analytics
- Responsive layouts using Tailwind's breakpoint system (mobile-first, md: tablet, lg: desktop)

**State Management**:
- TanStack Query (React Query) for server state management and caching
- Component-level state with React hooks
- Query client configured with custom fetch wrappers and error handling

**Routing**: Wouter for lightweight client-side routing
- Single-page application with route-based component rendering
- Main routes: Home (/) and catch-all 404

**Design System**:
- Typography: Inter for UI text, JetBrains Mono for numerical data
- Color system using CSS custom properties with HSL values for light/dark mode support
- Spacing based on Tailwind's spacing scale (primarily 2, 4, 6, 8 units)
- Sports-focused UI with data visualization emphasis

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**API Design**: RESTful endpoints with session-based authentication
- `/api/auth/*` - Yahoo OAuth flow handling
- `/api/leagues` - League listing and selection
- `/api/league/:key` - League data with simulation results

**Session Management**:
- Express-session middleware for user sessions
- Session storage abstracted through IStorage interface
- Currently using in-memory storage (MemStorage implementation)
- Cookie-based session tracking with configurable security settings

**Simulation Engine**:
- Monte Carlo simulation algorithm (10,000 iterations default)
- Team strength calculation based on win percentage and points differential
- Playoff probability calculations for all teams
- Scenario generation (clinching, elimination, magic numbers)

**Data Layer**:
- Storage interface abstraction allowing multiple backends
- In-memory implementation for development
- Drizzle ORM configured for PostgreSQL migrations (prepared for production)
- Schema definitions using Drizzle with Zod validation

### External Dependencies

**Yahoo Fantasy Sports API**:
- OAuth 2.0 authentication flow
- League metadata and standings retrieval
- Team roster and statistics fetching
- Token management with refresh capability
- Client library: yahoo-fantasy npm package

**Database**:
- Configured for PostgreSQL via Neon serverless driver
- Drizzle ORM for type-safe database operations
- Schema includes: users, yahooTokens, leagues, teams, simulations
- Migration system via drizzle-kit

**Third-Party UI Libraries**:
- Recharts for data visualization (bar charts, probability displays)
- Radix UI primitives for accessible component foundations
- Lucide React for iconography
- date-fns for date formatting

**Development Tools**:
- Vite plugins for development experience (error overlay, cartographer, dev banner)
- TypeScript for type safety across full stack
- ESBuild for production builds

**Session Storage**:
- connect-pg-simple configured for PostgreSQL session store
- Falls back to memory storage in development

### Key Architectural Decisions

**Monorepo Structure**: Client, server, and shared code in single repository
- `/client` - React frontend
- `/server` - Express backend
- `/shared` - TypeScript types and schemas shared between frontend/backend

**Type Safety**: End-to-end TypeScript with shared schema definitions using Drizzle-Zod for validation

**Simulation Strategy**: Server-side Monte Carlo simulations to ensure consistent results and reduce client computational load

**Authentication Flow**: OAuth redirect-based flow with session persistence rather than JWT tokens for simpler state management

**Data Fetching Pattern**: React Query with custom query functions that handle authentication state and error scenarios

**Styling Approach**: Utility-first CSS with Tailwind combined with component variants using class-variance-authority for maintainable, reusable components

**Build Strategy**: Separate Vite build for frontend (SPA) and esbuild for backend (Node bundle), allowing independent deployment or combined hosting