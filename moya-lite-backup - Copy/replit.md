# Moya Lite - Premium Drinking Water Landing Page

## Overview

Moya Lite is a single-page marketing and order website for a premium drinking water brand. The application allows customers to learn about the product, view an Instagram gallery, and place orders for water bottle deliveries. Orders are stored in a PostgreSQL database and forwarded to Formspree for email notifications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for scroll animations and transitions
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (compiled with tsx for development, esbuild for production)
- **API Pattern**: Simple REST endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response handling
- **Database ORM**: Drizzle ORM with PostgreSQL

### Data Storage
- **Database**: PostgreSQL (connection via DATABASE_URL environment variable)
- **Schema Location**: `shared/schema.ts` defines all database tables
- **Current Tables**: 
  - `orders` - stores customer orders (name, phone, quantity, bottleSize, address, totalPrice)
- **Migrations**: Managed via `drizzle-kit push` command

### Project Structure
```
├── client/           # Frontend React application
│   ├── src/
│   │   ├── components/   # UI components (About, FAQ, Features, Hero, etc.)
│   │   ├── hooks/        # Custom React hooks
│   │   ├── lib/          # Utility functions and query client
│   │   └── pages/        # Page components
├── server/           # Backend Express application
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Database operations
│   └── db.ts         # Database connection
├── shared/           # Shared code between client and server
│   ├── schema.ts     # Drizzle database schema
│   └── routes.ts     # API route contracts with Zod schemas
```

### Build System
- Development: `npm run dev` - runs tsx to compile and execute server with Vite dev middleware
- Production: `npm run build` - builds client with Vite, bundles server with esbuild
- Database: `npm run db:push` - pushes schema changes to PostgreSQL

### Design Patterns
- **Shared Types**: Database schemas and API contracts are defined in `shared/` and used by both client and server
- **Type-Safe API**: Routes defined with Zod schemas ensure runtime validation matches TypeScript types
- **Component Library**: shadcn/ui provides consistent, accessible UI components

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connected via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### Third-Party Services
- **Formspree**: Order notifications forwarded to `https://formspree.io/f/xykgjoyb` for email delivery

### External Media
- **Video CDN**: Hero section loads video from `https://moya-lite-videos.vercel.app/waterfall.mp4`
- **Instagram Embeds**: Social gallery displays embedded Instagram posts

### Fonts
- **Google Fonts**: Poppins (display) and Inter (body) loaded from Google Fonts CDN