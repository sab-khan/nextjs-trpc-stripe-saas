# Complete Migration Guide: tRPC SaaS Starter

## 📊 Project Analysis

### Technology Stack
- **Framework**: Next.js 16.0.6 (App Router)
- **React**: 19.2.0
- **TypeScript**: 5.x
- **Styling**: Tailwind CSS 4.1.17 (latest)
- **UI Components**: Radix UI (60+ components)
- **API**: tRPC 11.7.2
- **Database**: MongoDB with Prisma 5.22.0
- **Authentication**: JWT with bcryptjs
- **Payments**: Stripe 20.0.0
- **Icons**: Lucide React

### Project Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes (tRPC, Stripe)
│   ├── dashboard/         # Protected dashboard pages
│   ├── page.tsx           # Login page
│   └── register/          # Registration page
├── components/            # React components
│   ├── ui/               # 60+ shadcn/ui components
│   ├── auth/             # Auth forms
│   ├── dashboard/        # Dashboard layout
│   └── [features]/       # Feature-specific components
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and server code
│   ├── server/           # Server-side code
│   │   ├── routers/      # tRPC routers
│   │   ├── auth/         # JWT & password
│   │   └── middleware/   # Audit & rate limiting
│   └── queries/          # Client-side query functions
└── types/                # TypeScript types
```

### Key Dependencies
**Core:**
- `next@16.0.6`
- `react@19.2.0`
- `@trpc/server@11.7.2`
- `@prisma/client@5.22.0`
- `zod@3.22.4`

**UI:**
- `@radix-ui/*` (20+ packages)
- `tailwindcss@4.1.17`
- `lucide-react@0.454.0`

**Auth:**
- `jsonwebtoken`
- `bcryptjs`

**Payments:**
- `stripe@20.0.0`
- `@stripe/stripe-js@8.5.3`

### Environment Variables Required
```env
# Required
DATABASE_URL="mongodb://..."          # MongoDB connection
JWT_SECRET="your-secret-key"          # JWT signing secret

# Optional (for Stripe)
STRIPE_SECRET_KEY="sk_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
STRIPE_PRICE_ID_PRO="price_..."
STRIPE_PRICE_ID_ENTERPRISE="price_..."
NEXT_PUBLIC_APP_URL="http://localhost:3001"
NODE_ENV="development"
PORT="3001"
```

---

## 🎯 Initial Setup Strategy

### ✅ **RECOMMENDED: Start with Fresh Next.js**

**Why this approach:**
1. ✅ Ensures correct Next.js version (16.0.6)
2. ✅ Clean baseline commit
3. ✅ Proper folder structure
4. ✅ All configs set up correctly
5. ✅ Easy to track what's original vs. migrated

**Steps:**

#### Step 1: Initialize Fresh Next.js Project
```bash
# In your git repo folder
npx create-next-app@16.0.6 . --typescript --tailwind --app --no-src-dir
# When prompted:
# - Use TypeScript? Yes
# - Use Tailwind CSS? Yes
# - Use App Router? Yes
# - Use src/ directory? NO (we'll add it manually)
# - Import alias? @/*

# Or if you prefer src/ directory:
npx create-next-app@16.0.6 . --typescript --tailwind --app --src-dir
```

#### Step 2: Commit Baseline
```bash
git add .
git commit -m "chore: initialize Next.js 16.0.6 project

- Next.js 16.0.6 with App Router
- TypeScript configuration
- Tailwind CSS setup
- Basic project structure"
```

#### Step 3: Install Core Dependencies
```bash
npm install @trpc/server@11.7.2 @prisma/client@5.22.0 prisma@5.22.0
npm install zod@3.22.4 jsonwebtoken bcryptjs
npm install @types/jsonwebtoken @types/bcryptjs
npm install stripe@20.0.0 @stripe/stripe-js@8.5.3
```

#### Step 4: Commit Dependencies
```bash
git add package.json package-lock.json
git commit -m "chore: add core dependencies

- tRPC server for type-safe APIs
- Prisma for database ORM
- Zod for validation
- JWT and bcrypt for authentication
- Stripe for payments"
```

#### Step 5: Configure Project
```bash
# Update tsconfig.json paths
# Update next.config.mjs
# Create components.json for shadcn/ui
# Set up PostCSS for Tailwind 4
```

#### Step 6: Commit Configuration
```bash
git add tsconfig.json next.config.mjs components.json postcss.config.mjs
git commit -m "chore: configure project settings

- TypeScript path aliases (@/*)
- Next.js configuration
- shadcn/ui setup
- Tailwind CSS 4 configuration"
```

**Now you have a clean baseline!** Proceed with migration commits.

---

### ⚠️ **ALTERNATIVE: If You Already Have Next.js**

If your target project already has Next.js set up:

1. **Check compatibility:**
   - Next.js version should be 16+
   - App Router must be enabled
   - TypeScript should be configured

2. **Update dependencies:**
   ```bash
   npm install @trpc/server@11.7.2 @prisma/client@5.22.0 prisma@5.22.0
   npm install zod jsonwebtoken bcryptjs stripe @stripe/stripe-js
   # ... (all dependencies from package.json)
   ```

3. **Ensure src/ directory structure:**
   - If using `src/`, keep it
   - If not, create `src/` and move `app/` into it

4. **Commit as baseline:**
   ```bash
   git commit -m "chore: prepare project for tRPC SaaS migration

- Add required dependencies
- Configure project structure
- Set up TypeScript paths"
   ```

---

## 📋 Complete Migration Plan

### Phase 0: Project Setup (Do First!)

#### Commit 0.1: "Initialize Next.js project"
**If starting fresh:**
- Fresh Next.js 16.0.6 installation
- TypeScript setup
- Tailwind CSS configuration

#### Commit 0.2: "Add core dependencies"
- tRPC, Prisma, Zod, JWT, bcrypt, Stripe
- All required packages

#### Commit 0.3: "Configure project settings"
- `tsconfig.json` with path aliases
- `next.config.mjs`
- `components.json` for shadcn/ui
- `postcss.config.mjs` for Tailwind 4
- `.gitignore` updates

#### Commit 0.4: "Set up Prisma and database schema"
- `prisma/schema.prisma` (full schema)
- Prisma client generation
- Database connection setup

**Files:**
```
prisma/schema.prisma
src/lib/server/db.ts
```

---

### Phase 1: Foundation & Infrastructure

#### Commit 1: "Add UI component library and utilities"
**Purpose**: Design system foundation

**Files:**
```
src/components/ui/          # All 60+ UI components
src/components/theme-provider.tsx
src/lib/utils.ts
src/app/globals.css
src/app/layout.tsx         # Update if needed
```

**Dependencies**: None (foundation)

**Installation:**
```bash
# If using shadcn/ui CLI:
npx shadcn@latest init
# Then add components as needed, OR
# Copy all components from source project
```

---

#### Commit 2: "Add TypeScript types and shared utilities"
**Purpose**: Core type definitions

**Files:**
```
src/types/auth.ts
src/lib/server/types.ts
```

**Dependencies**: None

---

#### Commit 3: "Add tRPC infrastructure and API route handler"
**Purpose**: Type-safe API layer

**Files:**
```
src/lib/server/trpc.ts
src/lib/server/utils/errors.ts
src/lib/trpc-client.ts
src/app/api/trpc/[trpc]/route.ts
```

**Dependencies**: 
- Commit 2 (types)
- Commit 0.4 (database)

**Note**: Update `createContext` to use your database setup

---

### Phase 2: Authentication System

#### Commit 4: "Add authentication server utilities"
**Purpose**: JWT and password hashing

**Files:**
```
src/lib/server/auth/jwt.ts
src/lib/server/auth/password.ts
```

**Dependencies**: Commit 2 (JWTPayload type)

**Environment**: Requires `JWT_SECRET` in `.env`

---

#### Commit 5: "Add authentication tRPC router"
**Purpose**: Backend authentication logic

**Files:**
```
src/lib/server/routers/auth.ts
src/lib/queries/auth.queries.ts
src/lib/server/routers/index.ts  # Create and export auth router
```

**Dependencies**: 
- Commit 3 (tRPC setup)
- Commit 4 (auth utilities)
- Commit 0.4 (database)

---

#### Commit 6: "Add authentication pages and components"
**Purpose**: User-facing authentication UI

**Files:**
```
src/app/page.tsx             # Login page
src/app/register/page.tsx    # Registration page
src/components/auth/login-form.tsx
src/components/auth/register-form.tsx
src/hooks/use-auth.ts
```

**Dependencies**: 
- Commit 1 (UI components: Button, Input, Card)
- Commit 5 (auth backend)

**Test**: Should be able to register and login

---

### Phase 3: Core Business Features

#### Commit 7: "Add users management (backend and queries)"
**Purpose**: User CRUD operations

**Files:**
```
src/lib/server/routers/users.ts
src/lib/queries/users.queries.ts
src/lib/queries/index.ts  # Create and export
src/lib/server/routers/index.ts  # Add users router
```

**Dependencies**: 
- Commit 3 (tRPC)
- Commit 5 (auth - uses protectedProcedure)

---

#### Commit 8: "Add organizations management"
**Purpose**: Multi-tenancy foundation

**Files:**
```
src/lib/server/routers/organizations.ts
src/lib/queries/organizations.queries.ts
src/lib/queries/index.ts  # Update
src/lib/server/routers/index.ts  # Update
src/hooks/use-organization.ts
```

**Dependencies**: 
- Commit 3 (tRPC)
- Commit 5 (auth)

---

#### Commit 9: "Add projects management"
**Purpose**: Core business entity

**Files:**
```
src/lib/server/routers/projects.ts
src/lib/queries/projects.queries.ts
src/lib/queries/index.ts  # Update
src/lib/server/routers/index.ts  # Update
```

**Dependencies**: 
- Commit 3 (tRPC)
- Commit 8 (organizations - projects belong to orgs)

---

#### Commit 10: "Add users and projects UI components"
**Purpose**: Frontend for core features

**Files:**
```
src/components/users/users-list.tsx
src/components/projects/projects-list.tsx
```

**Dependencies**: 
- Commit 1 (UI components)
- Commits 7-9 (backends)

---

### Phase 4: Dashboard & Navigation

#### Commit 11: "Add dashboard layout components"
**Purpose**: Navigation and shell

**Files:**
```
src/components/dashboard/header.tsx
src/components/dashboard/sidebar.tsx
src/hooks/use-mobile.ts
```

**Dependencies**: 
- Commit 1 (UI: Avatar, DropdownMenu, Badge)
- Commit 6 (use-auth hook)
- Commit 8 (use-organization hook)

---

#### Commit 12: "Add dashboard pages structure"
**Purpose**: Main dashboard and feature pages

**Files:**
```
src/app/dashboard/page.tsx
src/app/dashboard/users/page.tsx
src/app/dashboard/organizations/page.tsx
src/app/dashboard/projects/page.tsx
src/app/dashboard/settings/page.tsx
```

**Dependencies**: 
- Commit 11 (layout components)
- Commit 10 (feature components)

**Test**: Full dashboard should work

---

### Phase 5: Advanced Features

#### Commit 13: "Add middleware (audit logging and rate limiting)"
**Purpose**: Cross-cutting concerns

**Files:**
```
src/lib/server/middleware/audit.ts
src/lib/server/middleware/audit-middleware.ts
src/lib/server/middleware/rate-limit.ts
src/lib/server/middleware/rate-limit-middleware.ts
```

**Dependencies**: 
- Commit 3 (tRPC)
- Commit 0.4 (database)

---

#### Commit 14: "Add subscriptions management"
**Purpose**: Subscription system

**Files:**
```
src/lib/server/routers/subscriptions.ts
src/lib/server/routers/subscriptions-realtime.ts
src/lib/queries/subscriptions.queries.ts
src/lib/queries/index.ts  # Update
src/lib/server/routers/index.ts  # Update
src/lib/server/realtime/events.ts
src/hooks/use-subscription.ts
```

**Dependencies**: 
- Commit 3 (tRPC)
- Commit 8 (organizations)

---

#### Commit 15: "Add audit logs feature"
**Purpose**: Activity tracking

**Files:**
```
src/lib/server/routers/audit-logs.ts
src/lib/queries/audit-logs.queries.ts
src/lib/queries/index.ts  # Update
src/lib/server/routers/index.ts  # Update
src/components/audit-logs/audit-logs-list.tsx
src/app/dashboard/audit-logs/page.tsx
```

**Dependencies**: 
- Commit 13 (audit middleware)
- Commit 1 (UI components)

---

#### Commit 16: "Add API keys management"
**Purpose**: API access control

**Files:**
```
src/lib/server/routers/api-keys.ts
src/lib/queries/api-keys.queries.ts
src/lib/queries/index.ts  # Update
src/lib/server/routers/index.ts  # Update
src/components/api/api-test-panel.tsx
src/app/dashboard/api/page.tsx
```

**Dependencies**: 
- Commit 3 (tRPC)
- Commit 1 (UI components)

---

### Phase 6: Payment Integration

#### Commit 17: "Add Stripe server configuration"
**Purpose**: Payment processing foundation

**Files:**
```
src/lib/server/stripe.ts
src/lib/server/utils/stripe-dates.ts
```

**Dependencies**: 
- Commit 0.4 (database)

**Environment**: Requires Stripe keys in `.env`

---

#### Commit 18: "Add Stripe checkout and webhook handlers"
**Purpose**: Payment processing

**Files:**
```
src/app/api/stripe/checkout/route.ts
src/app/api/stripe/webhook/route.ts
src/app/dashboard/billing/page.tsx
```

**Dependencies**: 
- Commit 17 (Stripe config)
- Commit 14 (subscriptions)

---

### Phase 7: Polish & Utilities

#### Commit 19: "Add utility hooks and health check"
**Purpose**: Supporting utilities

**Files:**
```
src/hooks/use-toast.ts
src/lib/server/routers/health.ts
src/lib/server/routers/index.ts  # Update
```

**Dependencies**: 
- Commit 1 (UI for toast)
- Commit 3 (tRPC)

---

#### Commit 20: "Finalize and add documentation"
**Purpose**: Complete migration

**Files:**
```
# Any remaining files
# README.md updates
# Environment variable examples (.env.example)
```

---

## 🔧 Migration Checklist

### Pre-Migration
- [ ] Decide: Fresh Next.js or existing project?
- [ ] Create git repository (if not exists)
- [ ] Set up development environment
- [ ] Prepare MongoDB database (local or cloud)

### Phase 0: Setup
- [ ] Initialize Next.js project (or verify existing)
- [ ] Install all dependencies
- [ ] Configure TypeScript, Tailwind, etc.
- [ ] Set up Prisma schema
- [ ] Create `.env` file with required variables
- [ ] Test: `npm run dev` works

### During Migration
- [ ] Follow commits in order
- [ ] Test each commit before proceeding
- [ ] Fix import paths if structure differs
- [ ] Update environment variables as needed
- [ ] Run `npm run build` after major phases

### Post-Migration
- [ ] Run database migrations: `npx prisma migrate dev`
- [ ] Generate Prisma client: `npx prisma generate`
- [ ] Test authentication flow
- [ ] Test all CRUD operations
- [ ] Test Stripe integration (if using)
- [ ] Verify all routes work
- [ ] Check TypeScript compilation: `npx tsc --noEmit`
- [ ] Test production build: `npm run build`

---

## 🚨 Common Issues & Solutions

### Issue 1: Import Path Errors
**Problem**: `@/components` not resolving
**Solution**: 
- Check `tsconfig.json` paths configuration
- Ensure `@/*` maps to `./src/*` or `./*` depending on structure

### Issue 2: Prisma Client Not Generated
**Problem**: `@prisma/client` import errors
**Solution**:
```bash
npx prisma generate
```

### Issue 3: Environment Variables Missing
**Problem**: Runtime errors about missing env vars
**Solution**:
- Create `.env.local` file
- Add all required variables
- Restart dev server

### Issue 4: Tailwind Styles Not Working
**Problem**: Styles not applying
**Solution**:
- Check `postcss.config.mjs`
- Verify `globals.css` imports Tailwind
- Check `tailwind.config` (if using v3) or PostCSS config (v4)

### Issue 5: tRPC Route Not Found
**Problem**: 404 on `/api/trpc/*`
**Solution**:
- Verify `src/app/api/trpc/[trpc]/route.ts` exists
- Check Next.js routing structure
- Ensure App Router is enabled

---

## 📝 Commit Message Template

```
feat: [Brief description]

[Optional: Detailed description]

Files added:
- path/to/file1.ts
- path/to/file2.tsx

Dependencies:
- Requires commit X (feature name)

Environment:
- Requires JWT_SECRET (if applicable)
```

---

## 🎯 Quick Start Commands

```bash
# 1. Initialize project (if fresh)
npx create-next-app@16.0.6 . --typescript --tailwind --app --src-dir

# 2. Install dependencies
npm install @trpc/server@11.7.2 @prisma/client@5.22.0 prisma@5.22.0 zod jsonwebtoken bcryptjs stripe @stripe/stripe-js
npm install -D @types/jsonwebtoken @types/bcryptjs

# 3. Set up Prisma
npx prisma init
# Copy schema.prisma content
npx prisma generate

# 4. Create .env.local
echo "DATABASE_URL=..." > .env.local
echo "JWT_SECRET=..." >> .env.local

# 5. Start migration (follow commit plan)
```

---

## 📊 Migration Statistics

- **Total Commits**: 20-21 commits
- **Total Files**: ~150+ files
- **Estimated Time**: 2-4 hours (depending on experience)
- **Complexity**: Medium-High

---

## ✅ Success Criteria

After migration, you should have:
- ✅ Working authentication (login/register)
- ✅ Dashboard with navigation
- ✅ User management
- ✅ Organization management
- ✅ Project management
- ✅ All tRPC routes functional
- ✅ TypeScript compilation passes
- ✅ Production build succeeds

---

**Good luck with your migration!** 🚀

