# Dependency Graph & Migration Order

This document shows the dependency relationships between different parts of the codebase.

## Visual Dependency Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    PHASE 1: FOUNDATION                      │
└─────────────────────────────────────────────────────────────┘

Commit 1: UI Components & Utilities
├── No dependencies
└── Used by: Everything (UI layer)

Commit 2: TypeScript Types
├── No dependencies
└── Used by: All server code, auth, hooks

Commit 3: Database Setup
├── No dependencies
└── Used by: All server routers

Commit 4: tRPC Infrastructure
├── Depends on: Commit 2 (types), Commit 3 (db)
└── Used by: All routers, API routes


┌─────────────────────────────────────────────────────────────┐
│              PHASE 2: AUTHENTICATION                        │
└─────────────────────────────────────────────────────────────┘

Commit 5: Auth Utilities (JWT, Password)
├── Depends on: Commit 2 (JWTPayload type)
└── Used by: Commit 6 (auth router)

Commit 6: Auth Backend
├── Depends on: Commit 4 (tRPC), Commit 5 (auth utils), Commit 3 (db)
└── Used by: Commit 7 (auth frontend), All protected routes

Commit 7: Auth Frontend
├── Depends on: Commit 1 (UI: Button, Input, Card), Commit 6 (auth backend)
└── Used by: Dashboard (for auth checks)


┌─────────────────────────────────────────────────────────────┐
│              PHASE 3: CORE FEATURES                          │
└─────────────────────────────────────────────────────────────┘

Commit 8: Users Management
├── Depends on: Commit 4 (tRPC), Commit 6 (auth - protectedProcedure)
└── Used by: Commit 11 (users UI), Dashboard

Commit 9: Organizations Management
├── Depends on: Commit 4 (tRPC), Commit 6 (auth)
└── Used by: Commit 10 (projects), Commit 12 (dashboard header), Commit 15 (subscriptions)

Commit 10: Projects Management
├── Depends on: Commit 4 (tRPC), Commit 9 (organizations)
└── Used by: Commit 11 (projects UI), Dashboard

Commit 11: Core Feature UI
├── Depends on: Commit 1 (UI components), Commits 8-10 (backends)
└── Used by: Commit 13 (dashboard pages)


┌─────────────────────────────────────────────────────────────┐
│              PHASE 4: DASHBOARD                              │
└─────────────────────────────────────────────────────────────┘

Commit 12: Dashboard Layout
├── Depends on: Commit 1 (UI: Avatar, DropdownMenu, Badge)
│                Commit 7 (use-auth hook)
│                Commit 9 (use-organization hook)
└── Used by: Commit 13 (dashboard pages)

Commit 13: Dashboard Pages
├── Depends on: Commit 12 (layout), Commit 11 (feature components)
└── Complete dashboard experience


┌─────────────────────────────────────────────────────────────┐
│              PHASE 5: ADVANCED FEATURES                      │
└─────────────────────────────────────────────────────────────┘

Commit 14: Middleware
├── Depends on: Commit 4 (tRPC procedures), Commit 3 (db for audit)
└── Used by: Commit 16 (audit logs), All routers (optional enhancement)

Commit 15: Subscriptions
├── Depends on: Commit 4 (tRPC), Commit 9 (organizations)
└── Used by: Commit 19 (billing page)

Commit 16: Audit Logs
├── Depends on: Commit 14 (audit middleware), Commit 1 (UI)
└── Standalone feature

Commit 17: API Keys
├── Depends on: Commit 4 (tRPC), Commit 1 (UI)
└── Standalone feature


┌─────────────────────────────────────────────────────────────┐
│              PHASE 6: PAYMENT INTEGRATION                    │
└─────────────────────────────────────────────────────────────┘

Commit 18: Stripe Configuration
├── Depends on: Commit 3 (db for subscription updates)
└── Used by: Commit 19 (Stripe routes)

Commit 19: Stripe Routes
├── Depends on: Commit 18 (Stripe config), Commit 15 (subscriptions)
└── Complete payment flow


┌─────────────────────────────────────────────────────────────┐
│              PHASE 7: POLISH                                 │
└─────────────────────────────────────────────────────────────┘

Commit 20: Utility Hooks
├── Depends on: Commit 1 (UI for toast), Commit 4 (tRPC)
└── Enhancements

Commit 21: Finalize
└── Any remaining files, configs, documentation
```

## Critical Path (Minimum Viable Migration)

If you need to migrate in the smallest number of commits:

1. **Foundation** (Commits 1-4): UI, Types, DB, tRPC
2. **Authentication** (Commits 5-7): Complete auth system
3. **Core Features** (Commits 8-11): Users, Orgs, Projects
4. **Dashboard** (Commits 12-13): UI shell
5. **Everything Else** (Commits 14-21): Advanced features

## Dependency Matrix

| Feature | Requires | Provides |
|---------|----------|----------|
| UI Components | None | Design system |
| Types | None | Type definitions |
| Database | None | Data access |
| tRPC Setup | Types, DB | API infrastructure |
| Auth Utils | Types | JWT, password hashing |
| Auth Backend | tRPC, Auth Utils, DB | Authentication API |
| Auth Frontend | UI, Auth Backend | Login/Register pages |
| Users Backend | tRPC, Auth | User management API |
| Organizations | tRPC, Auth | Multi-tenancy |
| Projects | tRPC, Organizations | Project management |
| Dashboard Layout | UI, Auth, Organizations | Navigation shell |
| Dashboard Pages | Layout, Features | Complete UI |
| Middleware | tRPC, DB | Audit, rate limiting |
| Subscriptions | tRPC, Organizations | Billing system |
| Audit Logs | Middleware, UI | Activity tracking |
| API Keys | tRPC, UI | API access |
| Stripe Config | DB | Payment setup |
| Stripe Routes | Stripe Config, Subscriptions | Payment processing |

## Import Dependency Chains

### Server-Side Chain:
```
route.ts → trpc.ts → routers/*.ts → db.ts
                              ↓
                         auth/jwt.ts
                         auth/password.ts
                         middleware/*.ts
```

### Client-Side Chain:
```
page.tsx → components/*.tsx → hooks/*.ts → queries/*.ts → trpc-client.ts
                ↓
           ui/*.tsx (design system)
```

## Breaking Down Complex Commits

If any commit feels too large, you can split:

### Commit 1 (UI Components) can split into:
- 1a: Core UI (Button, Input, Card, Label)
- 1b: Form UI (Form, Field, Checkbox, Radio, Select)
- 1c: Navigation UI (Dropdown, Menu, Tabs, Sidebar)
- 1d: Feedback UI (Toast, Alert, Dialog, Skeleton)
- 1e: Advanced UI (Table, Chart, Calendar, etc.)

### Commit 13 (Dashboard Pages) can split into:
- 13a: Dashboard home page
- 13b: Users page
- 13c: Organizations page
- 13d: Projects page
- 13e: Settings page

## Testing Strategy Per Commit

After each commit, test:

1. **TypeScript compilation**: `tsc --noEmit`
2. **Build**: `npm run build`
3. **Runtime**: Start dev server and test affected features
4. **Dependencies**: Verify imports resolve correctly

## Rollback Strategy

Each commit should be:
- **Atomic**: All related files together
- **Reversible**: Can be reverted if issues found
- **Testable**: Can verify it works independently
- **Documented**: Clear commit message explaining what and why

## Common Pitfalls to Avoid

1. ❌ **Skipping dependencies**: Don't add routers before tRPC setup
2. ❌ **Mixing layers**: Don't add UI and backend in same commit
3. ❌ **Incomplete features**: Don't add router without queries
4. ❌ **Breaking changes**: Don't modify existing files unnecessarily
5. ❌ **Large commits**: Split if commit has 20+ files

## Recommended Commit Size

- **Small**: 1-5 files (utilities, single components)
- **Medium**: 5-15 files (feature modules, routers with queries)
- **Large**: 15-30 files (UI library, multiple related features)
- **Avoid**: 30+ files in single commit (split it)

This structure ensures your GitHub history tells a clear, logical story of building a SaaS application.

