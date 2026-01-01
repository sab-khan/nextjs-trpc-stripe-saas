# Migration Plan: Logical Step-by-Step Commits

This document outlines a logical migration plan for moving the tRPC SaaS Starter codebase to another Next.js project with step-by-step commits that tell a coherent story.

## Project Structure Overview

The project is organized in layers:
- **Foundation Layer**: UI components, utilities, types, styling
- **Infrastructure Layer**: Database setup, tRPC configuration, API routes
- **Authentication Layer**: Login, registration, JWT, sessions
- **Core Features**: Users, Organizations, Projects management
- **Dashboard Layer**: UI shell, navigation, layout
- **Advanced Features**: Subscriptions, billing, audit logs, API keys
- **Integration Layer**: Stripe payment processing

---

## Commit Strategy

### Phase 1: Foundation & Infrastructure (Commits 1-4)

#### Commit 1: "Add UI component library and utilities"
**Purpose**: Establish the design system foundation
**Files**:
```
src/components/ui/          # All UI components (60+ files)
src/lib/utils.ts            # cn() utility function
src/components/theme-provider.tsx
src/app/globals.css         # Tailwind theme configuration
src/app/layout.tsx          # Root layout (if not exists)
```

**Dependencies**: None
**Why first**: UI components are the building blocks for everything else

---

#### Commit 2: "Add TypeScript types and shared utilities"
**Purpose**: Define core type definitions
**Files**:
```
src/types/auth.ts
src/lib/server/types.ts     # JWTPayload, TRPCContext, ApiError
```

**Dependencies**: None
**Why second**: Types are needed before implementing features

---

#### Commit 3: "Add database configuration and Prisma setup"
**Purpose**: Set up data layer foundation
**Files**:
```
src/lib/server/db.ts        # Prisma client singleton
prisma/schema.prisma        # Database schema (if moving)
```

**Dependencies**: None
**Why third**: Database is needed before server-side logic

---

#### Commit 4: "Add tRPC infrastructure and API route handler"
**Purpose**: Set up type-safe API layer
**Files**:
```
src/lib/server/trpc.ts      # tRPC initialization, procedures
src/lib/server/utils/errors.ts
src/app/api/trpc/[trpc]/route.ts  # Next.js API route handler
src/lib/trpc-client.ts      # Client-side tRPC utilities
```

**Dependencies**: 
- Commit 2 (types)
- Commit 3 (database)

**Why fourth**: tRPC is the API layer that everything else builds on

---

### Phase 2: Authentication System (Commits 5-7)

#### Commit 5: "Add authentication server utilities (JWT and password hashing)"
**Purpose**: Core auth security functions
**Files**:
```
src/lib/server/auth/jwt.ts
src/lib/server/auth/password.ts
```

**Dependencies**: 
- Commit 2 (types for JWTPayload)

**Why fifth**: Auth utilities are needed before auth routes

---

#### Commit 6: "Add authentication tRPC router and queries"
**Purpose**: Backend authentication logic
**Files**:
```
src/lib/server/routers/auth.ts
src/lib/queries/auth.queries.ts
src/lib/server/routers/index.ts  # Add auth router export
```

**Dependencies**: 
- Commit 4 (tRPC setup)
- Commit 5 (auth utilities)
- Commit 3 (database)

**Why sixth**: Auth backend before frontend

---

#### Commit 7: "Add authentication pages and components"
**Purpose**: User-facing authentication UI
**Files**:
```
src/app/page.tsx             # Login page
src/app/register/page.tsx    # Registration page
src/components/auth/login-form.tsx
src/components/auth/register-form.tsx
src/hooks/use-auth.ts
```

**Dependencies**: 
- Commit 1 (UI components: Button, Input, Card)
- Commit 6 (auth backend)

**Why seventh**: Complete the authentication flow

---

### Phase 3: Core Business Features (Commits 8-11)

#### Commit 8: "Add users management (backend and queries)"
**Purpose**: User CRUD operations
**Files**:
```
src/lib/server/routers/users.ts
src/lib/queries/users.queries.ts
src/lib/queries/index.ts  # Export users queries
src/lib/server/routers/index.ts  # Add users router
```

**Dependencies**: 
- Commit 4 (tRPC)
- Commit 6 (auth - uses protectedProcedure)

**Why eighth**: Users are fundamental entities

---

#### Commit 9: "Add organizations management (backend and queries)"
**Purpose**: Multi-tenancy foundation
**Files**:
```
src/lib/server/routers/organizations.ts
src/lib/queries/organizations.queries.ts
src/lib/queries/index.ts  # Export organizations queries
src/lib/server/routers/index.ts  # Add organizations router
src/hooks/use-organization.ts
```

**Dependencies**: 
- Commit 4 (tRPC)
- Commit 6 (auth)

**Why ninth**: Organizations enable multi-tenancy

---

#### Commit 10: "Add projects management (backend and queries)"
**Purpose**: Core business entity
**Files**:
```
src/lib/server/routers/projects.ts
src/lib/queries/projects.queries.ts
src/lib/queries/index.ts  # Export projects queries
src/lib/server/routers/index.ts  # Add projects router
```

**Dependencies**: 
- Commit 4 (tRPC)
- Commit 9 (organizations - projects belong to orgs)

**Why tenth**: Projects are the main business entity

---

#### Commit 11: "Add users and projects UI components"
**Purpose**: Frontend for core features
**Files**:
```
src/components/users/users-list.tsx
src/components/projects/projects-list.tsx
```

**Dependencies**: 
- Commit 1 (UI components)
- Commit 8, 9, 10 (backend)

**Why eleventh**: Complete the core feature set

---

### Phase 4: Dashboard & Navigation (Commits 12-13)

#### Commit 12: "Add dashboard layout components"
**Purpose**: Navigation and shell
**Files**:
```
src/components/dashboard/header.tsx
src/components/dashboard/sidebar.tsx
src/hooks/use-mobile.ts  # Used by sidebar
```

**Dependencies**: 
- Commit 1 (UI components: Avatar, DropdownMenu, Badge)
- Commit 7 (use-auth hook)
- Commit 9 (use-organization hook)

**Why twelfth**: Dashboard shell before pages

---

#### Commit 13: "Add dashboard pages structure"
**Purpose**: Main dashboard and feature pages
**Files**:
```
src/app/dashboard/page.tsx
src/app/dashboard/users/page.tsx
src/app/dashboard/organizations/page.tsx
src/app/dashboard/projects/page.tsx
src/app/dashboard/settings/page.tsx
```

**Dependencies**: 
- Commit 12 (layout components)
- Commit 11 (feature components)

**Why thirteenth**: Complete dashboard experience

---

### Phase 5: Advanced Features (Commits 14-17)

#### Commit 14: "Add middleware (audit logging and rate limiting)"
**Purpose**: Cross-cutting concerns
**Files**:
```
src/lib/server/middleware/audit.ts
src/lib/server/middleware/audit-middleware.ts
src/lib/server/middleware/rate-limit.ts
src/lib/server/middleware/rate-limit-middleware.ts
```

**Dependencies**: 
- Commit 4 (tRPC - middleware uses procedures)
- Commit 3 (database - audit logs)

**Why fourteenth**: Middleware enhances existing routers

---

#### Commit 15: "Add subscriptions management (backend and queries)"
**Purpose**: Subscription system
**Files**:
```
src/lib/server/routers/subscriptions.ts
src/lib/server/routers/subscriptions-realtime.ts
src/lib/queries/subscriptions.queries.ts
src/lib/queries/index.ts  # Export subscriptions queries
src/lib/server/routers/index.ts  # Add subscriptions routers
src/lib/server/realtime/events.ts
src/hooks/use-subscription.ts
```

**Dependencies**: 
- Commit 4 (tRPC)
- Commit 9 (organizations)

**Why fifteenth**: Subscriptions before billing UI

---

#### Commit 16: "Add audit logs feature"
**Purpose**: Activity tracking
**Files**:
```
src/lib/server/routers/audit-logs.ts
src/lib/queries/audit-logs.queries.ts
src/lib/queries/index.ts  # Export audit logs queries
src/lib/server/routers/index.ts  # Add audit logs router
src/components/audit-logs/audit-logs-list.tsx
src/app/dashboard/audit-logs/page.tsx
```

**Dependencies**: 
- Commit 14 (audit middleware)
- Commit 1 (UI components)

**Why sixteenth**: Audit logs use the middleware from commit 14

---

#### Commit 17: "Add API keys management"
**Purpose**: API access control
**Files**:
```
src/lib/server/routers/api-keys.ts
src/lib/queries/api-keys.queries.ts
src/lib/queries/index.ts  # Export API keys queries
src/lib/server/routers/index.ts  # Add API keys router
src/components/api/api-test-panel.tsx
src/app/dashboard/api/page.tsx
```

**Dependencies**: 
- Commit 4 (tRPC)
- Commit 1 (UI components)

**Why seventeenth**: API keys are a separate feature module

---

### Phase 6: Payment Integration (Commits 18-19)

#### Commit 18: "Add Stripe server configuration and utilities"
**Purpose**: Payment processing foundation
**Files**:
```
src/lib/server/stripe.ts
src/lib/server/utils/stripe-dates.ts
```

**Dependencies**: 
- Commit 3 (database - for subscription updates)

**Why eighteenth**: Stripe config before routes

---

#### Commit 19: "Add Stripe checkout and webhook handlers"
**Purpose**: Payment processing
**Files**:
```
src/app/api/stripe/checkout/route.ts
src/app/api/stripe/webhook/route.ts
src/app/dashboard/billing/page.tsx
```

**Dependencies**: 
- Commit 18 (Stripe config)
- Commit 15 (subscriptions)

**Why nineteenth**: Payment integration completes the SaaS features

---

### Phase 7: Polish & Utilities (Commits 20-21)

#### Commit 20: "Add utility hooks and health check"
**Purpose**: Supporting utilities
**Files**:
```
src/hooks/use-toast.ts
src/lib/server/routers/health.ts
src/lib/server/routers/index.ts  # Add health router
```

**Dependencies**: 
- Commit 1 (UI components for toast)
- Commit 4 (tRPC)

**Why twentieth**: Utility features that enhance the app

---

#### Commit 21: "Add remaining UI components and finalize"
**Purpose**: Complete any missing pieces
**Files**:
```
# Any remaining UI components not yet used
# Configuration files if needed
# Environment variable examples
```

**Dependencies**: All previous commits

**Why twenty-first**: Final polish and completeness

---

## File Dependencies Map

### Critical Dependencies:
- **tRPC routers** depend on: `trpc.ts`, `db.ts`, `types.ts`
- **Auth components** depend on: UI components (Button, Input, Card)
- **Dashboard pages** depend on: Dashboard components, hooks, feature components
- **Stripe routes** depend on: Stripe config, subscriptions router
- **All queries** depend on: `trpc-client.ts`

### Import Patterns:
- Server routers import from: `../trpc`, `../db`, `../auth/*`, `../types`
- Client components import from: `@/components/ui/*`, `@/hooks/*`, `@/lib/queries/*`
- Pages import from: `@/components/*`, `@/hooks/*`

---

## Migration Checklist

### Before Starting:
- [ ] Ensure target project has Next.js 16+ with App Router
- [ ] Install dependencies: `@trpc/server`, `@prisma/client`, `bcryptjs`, `jsonwebtoken`, `zod`, etc.
- [ ] Set up Prisma with your database
- [ ] Configure environment variables (JWT_SECRET, DATABASE_URL, etc.)
- [ ] Set up Tailwind CSS with the same config

### During Migration:
- [ ] Follow commits in order (don't skip dependencies)
- [ ] Test each commit before moving to next
- [ ] Update import paths if target project structure differs
- [ ] Adapt database schema if using different database
- [ ] Update environment variables as needed

### After Migration:
- [ ] Run database migrations
- [ ] Test authentication flow
- [ ] Test all CRUD operations
- [ ] Test Stripe integration (if using)
- [ ] Verify all routes work
- [ ] Check TypeScript compilation

---

## Alternative: Smaller Commit Strategy

If you want more granular commits, you can split:

1. **UI Components** into multiple commits (forms, navigation, feedback, etc.)
2. **Each router** into separate commits
3. **Each dashboard page** into separate commits
4. **Stripe** into checkout and webhook separately

This creates more commits but tells a more detailed story.

---

## Commit Message Template

```
feat: [Brief description]

[Optional: Detailed description of what was added]

Files added:
- path/to/file1.ts
- path/to/file2.tsx

Dependencies:
- Requires commit X (feature name)
- Requires commit Y (feature name)
```

---

## Notes

1. **Order matters**: Each commit builds on previous ones
2. **Test incrementally**: Verify each commit works before proceeding
3. **Adapt as needed**: Adjust based on your target project structure
4. **Document changes**: Note any adaptations you make
5. **Keep it logical**: Each commit should represent a complete, working feature or layer

This plan ensures your GitHub history tells a clear story of building a SaaS application from foundation to full-featured product.

