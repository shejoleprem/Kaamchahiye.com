# KaamChahiye.com - Job Marketplace Platform

## Overview

KaamChahiye.com is a mobile-first job marketplace connecting daily wage laborers with hirers. The platform enables workers to find jobs and apply for them, while hirers can post jobs, manage listings, and hire applicants. The application prioritizes accessibility for low-literacy users through visual-first design, large touch targets, and minimal text.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack**
- **React 18** with **Vite** for fast development and optimized production builds
- **TypeScript** for type safety across the application
- **Wouter** for client-side routing (lightweight React Router alternative)
- **TanStack Query (React Query)** for server state management and data fetching

**UI Component System**
- **Shadcn/ui** component library based on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Class Variance Authority (CVA)** for component variant management
- Custom color system supporting light/dark modes via CSS variables

**State Management**
- React Context API for authentication state (`AuthContext`)
- TanStack Query for server state caching and synchronization
- Local storage for token persistence and user session data

**Design Philosophy**
- Mobile-first responsive design inspired by Uber and Swiggy
- Large touch targets (minimum 44px) for accessibility
- Icon-heavy navigation with minimal text
- Fixed bottom navigation bar for core actions
- Visual-first communication for low-literacy users
- Single-column layouts on mobile devices

### Backend Architecture

**Server Framework**
- **Express.js** on Node.js with TypeScript
- Custom middleware for request logging and JSON body parsing
- Raw body capture for webhook/payment integration readiness

**API Design**
- RESTful API architecture with resource-based endpoints
- Simple token-based authentication (Base64 encoded user ID + timestamp)
- Authorization middleware protecting user-specific routes
- Modular route registration system

**Data Access Layer**
- Abstract storage interface (`IStorage`) for data operations
- In-memory storage implementation for development/testing
- Designed for easy migration to database-backed storage
- CRUD operations for Users, Labour Profiles, Hirer Profiles, Jobs, and Applications

**Authentication Flow**
- Registration creates user account with role (labour/hirer)
- Login returns user object with token
- Token stored in localStorage and sent via Authorization header
- Middleware validates token and attaches userId to requests

### Data Models

**Core Entities**
- **Users**: Authentication and basic profile (phone, password, name, role)
- **Labour Profiles**: Skills, experience, location, availability
- **Hirer Profiles**: Company name, location, contact person
- **Jobs**: Title, description, category, location, wage, worker requirements, status
- **Applications**: Links labourers to jobs with status tracking (pending/accepted/rejected)

**Schema Validation**
- Drizzle ORM schema definitions in TypeScript
- Zod schemas generated from Drizzle tables for runtime validation
- PostgreSQL as target database dialect
- UUID primary keys with auto-generation

### Role-Based Access

**Labour User Flow**
1. Browse and filter available jobs
2. View job details with rich information
3. Apply to jobs (one application per job)
4. Track application status (pending/accepted/rejected)
5. Manage personal profile with skills and location

**Hirer User Flow**
1. Post new job listings with detailed requirements
2. View and manage active/closed job listings
3. Review applicants for each job
4. Accept/reject applications
5. Auto-close jobs when worker quota is filled
6. Manage company profile

### UI Component Architecture

**Reusable Components**
- `JobCard`: Displays job summary with apply action
- `ApplicationCard`: Shows applicant details with hire/reject actions
- `BottomNav`: Fixed navigation bar with role-based links
- `ConfirmDialog`: Modal for confirming critical actions
- `JobDetailsModal`: Full job information in overlay
- `SkeletonJobCard`: Loading state placeholder

**Page Components**
- `Welcome`: Role selection landing page
- `Login`: Combined login/signup with role parameter
- `LabourDashboard`: Job browsing with filters
- `LabourApplications`: Application status tracking
- `LabourProfile`: Profile management
- `HirerDashboard`: Job listing management with tabs
- `PostJob`: Job creation form
- `ViewApplicants`: Applicant review and hiring
- `HirerProfile`: Company profile management

### Build and Development

**Development Setup**
- Vite dev server with HMR for fast iteration
- Express server runs concurrently for API
- Replit-specific plugins for runtime error overlay and dev tools

**Production Build**
- Vite builds optimized client bundle to `dist/public`
- esbuild bundles server code to `dist/index.js`
- ESM module format throughout
- Static file serving from built client

**Path Aliases**
- `@/`: Client source directory
- `@shared/`: Shared code between client and server
- `@assets/`: Static assets and generated images

## External Dependencies

### Database
- **Neon Serverless PostgreSQL** via `@neondatabase/serverless`
- **Drizzle ORM** for schema definition and query building
- **Drizzle Kit** for migrations management
- Connection via `DATABASE_URL` environment variable

### UI Framework Libraries
- **Radix UI**: Accessible component primitives (20+ components)
- **Lucide React**: Icon library for consistent iconography
- **date-fns**: Date formatting and manipulation
- **Embla Carousel**: Touch-friendly carousel component

### Form Management
- **React Hook Form**: Form state and validation
- **Hookform Resolvers**: Integration with Zod schemas
- **Zod**: Runtime type validation and schema definition

### Utility Libraries
- **clsx** and **tailwind-merge**: Conditional className composition
- **cmdk**: Command palette component
- **class-variance-authority**: Type-safe component variants

### Development Tools
- **Replit Vite Plugins**: Runtime error overlay, cartographer, dev banner
- **TypeScript**: Type checking and IntelliSense
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Session Management
- **connect-pg-simple**: PostgreSQL session store for Express (prepared for session management)

### Category Assets
- Pre-generated category images stored in `attached_assets/generated_images/`
- Construction, Cleaning, Delivery, and Agriculture category visuals
- Worker and hirer icon illustrations