# KII Platform - Knowledge Interaction Ireland

## Overview

KII (Knowledge Interaction Ireland) is a national digital platform designed to connect Irish academics with external collaboration opportunities, track societal impact engagements, and provide recognition for knowledge exchange activities. The platform serves two primary user types: academic researchers who log and track their external engagements, and partner organizations seeking academic expertise.

The application is built as a modern full-stack web platform with a React-based frontend and Express backend, designed with institutional credibility and efficiency in mind. It emphasizes clear data visualization, streamlined workflows for busy researchers, and sophisticated recognition mechanisms through a badge system.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

**November 2025:**
- **Fixed Opportunities Feature with Fresh Data (Nov 22)**
  - Added 10 realistic Irish opportunities from the last 2 months
  - Publication dates range from October 15 to November 18, 2025
  - All opportunities have future deadlines (December 2025 - January 2026)
  - Diverse sectors: Healthcare, Climate & Environment, Education, Technology, Agriculture, Social Policy, Energy
  - Multiple regions: Dublin, Cork, Galway, Limerick, Nationwide
  - Various types: Collaboration, Workshop, Policy Input, Media, Funding, Consultation
- **Fixed Authentication Session Issues**
  - Resolved "Failed to create profile" error for both Academic and Partner roles
  - Updated session configuration: saveUninitialized: true, secure based on NODE_ENV
  - Added explicit session.save() in OAuth callback for reliable authentication
- **Fixed Opportunity Board Navigation**
  - Created OpportunityDetail page for viewing full opportunity information
  - Added route /opportunities/:id for individual opportunity pages
  - Fixed "View Details" button to navigate to detail page instead of broken link
- **Fixed Welcome Page Navigation**
  - Added onClick handler to "Learn More" button
  - Button now smoothly scrolls to features section
- Implemented collapsible filter lists in FilterSidebar with "show more/less" functionality
  - Sector, County, and Engagement Type filters now show first 5 items with expand/collapse
  - Selected items remain visible when list is collapsed to avoid user confusion
  - Improved UX for large filter lists to reduce visual clutter
- Added LinkedIn URL and Phone Number fields to profile schema and UI
  - Fields fully integrated into database (linkedin_url, phone_number columns)
  - Enhanced EditProfileDialog with new contact information fields
  - All profile fields persist correctly to database
- Fixed engagement creation bug (apiRequest parameter order)
- Attempted Uppy integration for profile photo uploads (deferred due to React/Preact conflicts)
- Maintained URL-based photo upload approach for profile photos

**January 2025:**
- Updated KII logo to match official brand design with stacked layout
- Created reusable Logo component with full and compact variants
- Enhanced onboarding with comprehensive Irish HEI institutions, all 26 counties, and 33 academic disciplines
- Fixed profile creation bug and improved role persistence for existing users

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and data fetching

**UI Component Strategy:**
- Radix UI primitives for accessible, unstyled component foundations
- shadcn/ui component library built on Radix UI (New York style variant)
- Tailwind CSS for styling with custom design tokens
- Class Variance Authority (CVA) for variant-based component styling

**Design System:**
- Custom color palette using HSL color space with CSS variables
- Inter font family (Google Fonts) for modern, professional typography
- Comprehensive spacing system using Tailwind's spacing scale
- Light/dark theme support with ThemeProvider context
- Professional aesthetic inspired by Linear, Notion, and ORCID academic portals
- Reusable Logo component matching official PDF brand design:
  - Horizontal layout: "KII" in bold large text with "Knowledge", "Interaction", "Ireland" stacked vertically to the right
  - Consistent logo display across all pages (welcome header, sidebar, etc.)

**State Management:**
- React Query for server state (engagements, opportunities, profiles, badges)
- React Context for theme management
- Local component state for UI interactions
- Form state managed by React Hook Form with Zod validation

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server and API routing
- TypeScript for type safety across the stack
- Session-based authentication using express-session

**API Design:**
- RESTful API endpoints under `/api` prefix
- Consistent response patterns with error handling
- Request/response logging middleware for debugging
- Protected routes requiring authentication

**Key API Endpoints:**
- `/api/auth/*` - Authentication and user management
- `/api/profile` - User profile CRUD operations
- `/api/engagements` - Engagement tracking and statistics
- `/api/opportunities` - Opportunity discovery and filtering
- `/api/badges/*` - Badge system and achievements

### Data Storage Solutions

**Database:**
- PostgreSQL as the primary database (via Neon serverless)
- Drizzle ORM for type-safe database operations
- Schema-first approach with migration support via drizzle-kit

**Schema Design:**
- `users` - Core user authentication and profile data
- `profiles` - Extended user information (institution, sector, expertise)
- `engagements` - Logged external engagement activities
- `opportunities` - Posted collaboration opportunities
- `badges` - Achievement definitions and criteria
- `userBadges` - User-specific badge awards
- `sessions` - Session storage for authentication (connect-pg-simple)

**Data Relationships:**
- User → Profile (one-to-one with cascade delete)
- User → Engagements (one-to-many with cascade delete)
- User → UserBadges (many-to-many through junction table)
- Indexed queries for performance (session expiration lookup)

### Authentication and Authorization

**Authentication Strategy:**
- Replit Auth integration using OpenID Connect (OIDC)
- Passport.js with openid-client strategy
- Session-based authentication (not JWT)
- PostgreSQL session store for persistence

**Session Management:**
- 7-day session TTL (time to live)
- HTTP-only, secure cookies
- Session table with automatic expiration cleanup
- Token refresh mechanism for long-lived sessions

**Protected Routes:**
- Server-side: `isAuthenticated` middleware
- Client-side: `ProtectedRoute` component wrapper
- Automatic redirect to login for unauthenticated users
- 401 error handling with graceful degradation

### External Dependencies

**Core Infrastructure:**
- Neon Database (serverless PostgreSQL hosting)
- Replit Authentication service (OIDC provider)
- WebSocket support for Neon database connections

**Third-Party UI Libraries:**
- Radix UI component primitives (18+ components)
- Lucide React for iconography
- date-fns for date formatting and manipulation
- cmdk for command palette functionality

**Development Tools:**
- Replit-specific Vite plugins (cartographer, dev banner, runtime error overlay)
- TypeScript compiler for type checking
- Tailwind CSS with PostCSS for style processing

**Data Validation:**
- Zod for runtime schema validation
- drizzle-zod for auto-generating schemas from database models
- React Hook Form resolvers for form validation

**Key Design Decisions:**

1. **Serverless Database Choice:** Neon PostgreSQL chosen for scalability and Replit platform integration, with WebSocket connection pooling for optimal performance

2. **Session vs JWT:** Session-based auth provides better security for a platform requiring institutional trust, with server-side session invalidation capabilities

3. **Monorepo Structure:** Shared schema between client and server prevents type drift and enables end-to-end type safety

4. **Badge System Architecture:** Separate badge definitions from user awards allows for dynamic criteria evaluation and future badge additions without schema changes

5. **Query Client Configuration:** Disabled automatic refetching to reduce unnecessary API calls, relying on explicit invalidation after mutations