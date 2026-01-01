# Complete File List by Commit Phase

This document lists all files in `/src` organized by the logical commit phases.

## Phase 1: Foundation & Infrastructure

### Commit 1: UI Component Library
```
src/components/ui/accordion.tsx
src/components/ui/alert-dialog.tsx
src/components/ui/alert.tsx
src/components/ui/aspect-ratio.tsx
src/components/ui/avatar.tsx
src/components/ui/badge.tsx
src/components/ui/breadcrumb.tsx
src/components/ui/button-group.tsx
src/components/ui/button.tsx
src/components/ui/calendar.tsx
src/components/ui/card.tsx
src/components/ui/carousel.tsx
src/components/ui/chart.tsx
src/components/ui/checkbox.tsx
src/components/ui/collapsible.tsx
src/components/ui/command.tsx
src/components/ui/context-menu.tsx
src/components/ui/dialog.tsx
src/components/ui/drawer.tsx
src/components/ui/dropdown-menu.tsx
src/components/ui/empty.tsx
src/components/ui/field.tsx
src/components/ui/form.tsx
src/components/ui/hover-card.tsx
src/components/ui/input-group.tsx
src/components/ui/input-otp.tsx
src/components/ui/input.tsx
src/components/ui/item.tsx
src/components/ui/kbd.tsx
src/components/ui/label.tsx
src/components/ui/menubar.tsx
src/components/ui/navigation-menu.tsx
src/components/ui/pagination.tsx
src/components/ui/popover.tsx
src/components/ui/progress.tsx
src/components/ui/radio-group.tsx
src/components/ui/resizable.tsx
src/components/ui/scroll-area.tsx
src/components/ui/select.tsx
src/components/ui/separator.tsx
src/components/ui/sheet.tsx
src/components/ui/sidebar.tsx
src/components/ui/skeleton.tsx
src/components/ui/slider.tsx
src/components/ui/sonner.tsx
src/components/ui/spinner.tsx
src/components/ui/switch.tsx
src/components/ui/table.tsx
src/components/ui/tabs.tsx
src/components/ui/textarea.tsx
src/components/ui/toast.tsx
src/components/ui/toaster.tsx
src/components/ui/toggle-group.tsx
src/components/ui/toggle.tsx
src/components/ui/tooltip.tsx
src/components/theme-provider.tsx
src/lib/utils.ts
src/app/globals.css
src/app/layout.tsx
```

### Commit 2: TypeScript Types
```
src/types/auth.ts
src/lib/server/types.ts
```

### Commit 3: Database Configuration
```
src/lib/server/db.ts
```

### Commit 4: tRPC Infrastructure
```
src/lib/server/trpc.ts
src/lib/server/utils/errors.ts
src/lib/trpc-client.ts
src/app/api/trpc/[trpc]/route.ts
```

---

## Phase 2: Authentication System

### Commit 5: Auth Utilities
```
src/lib/server/auth/jwt.ts
src/lib/server/auth/password.ts
```

### Commit 6: Auth Backend
```
src/lib/server/routers/auth.ts
src/lib/queries/auth.queries.ts
src/lib/server/routers/index.ts (update to include auth)
```

### Commit 7: Auth Frontend
```
src/app/page.tsx
src/app/register/page.tsx
src/components/auth/login-form.tsx
src/components/auth/register-form.tsx
src/hooks/use-auth.ts
```

---

## Phase 3: Core Business Features

### Commit 8: Users Management
```
src/lib/server/routers/users.ts
src/lib/queries/users.queries.ts
src/lib/queries/index.ts (update)
src/lib/server/routers/index.ts (update)
```

### Commit 9: Organizations Management
```
src/lib/server/routers/organizations.ts
src/lib/queries/organizations.queries.ts
src/lib/queries/index.ts (update)
src/lib/server/routers/index.ts (update)
src/hooks/use-organization.ts
```

### Commit 10: Projects Management
```
src/lib/server/routers/projects.ts
src/lib/queries/projects.queries.ts
src/lib/queries/index.ts (update)
src/lib/server/routers/index.ts (update)
```

### Commit 11: Core Feature UI
```
src/components/users/users-list.tsx
src/components/projects/projects-list.tsx
```

---

## Phase 4: Dashboard & Navigation

### Commit 12: Dashboard Layout
```
src/components/dashboard/header.tsx
src/components/dashboard/sidebar.tsx
src/hooks/use-mobile.ts
```

### Commit 13: Dashboard Pages
```
src/app/dashboard/page.tsx
src/app/dashboard/users/page.tsx
src/app/dashboard/organizations/page.tsx
src/app/dashboard/projects/page.tsx
src/app/dashboard/settings/page.tsx
```

---

## Phase 5: Advanced Features

### Commit 14: Middleware
```
src/lib/server/middleware/audit.ts
src/lib/server/middleware/audit-middleware.ts
src/lib/server/middleware/rate-limit.ts
src/lib/server/middleware/rate-limit-middleware.ts
```

### Commit 15: Subscriptions
```
src/lib/server/routers/subscriptions.ts
src/lib/server/routers/subscriptions-realtime.ts
src/lib/queries/subscriptions.queries.ts
src/lib/queries/index.ts (update)
src/lib/server/routers/index.ts (update)
src/lib/server/realtime/events.ts
src/hooks/use-subscription.ts
```

### Commit 16: Audit Logs
```
src/lib/server/routers/audit-logs.ts
src/lib/queries/audit-logs.queries.ts
src/lib/queries/index.ts (update)
src/lib/server/routers/index.ts (update)
src/components/audit-logs/audit-logs-list.tsx
src/app/dashboard/audit-logs/page.tsx
```

### Commit 17: API Keys
```
src/lib/server/routers/api-keys.ts
src/lib/queries/api-keys.queries.ts
src/lib/queries/index.ts (update)
src/lib/server/routers/index.ts (update)
src/components/api/api-test-panel.tsx
src/app/dashboard/api/page.tsx
```

---

## Phase 6: Payment Integration

### Commit 18: Stripe Configuration
```
src/lib/server/stripe.ts
src/lib/server/utils/stripe-dates.ts
```

### Commit 19: Stripe Routes
```
src/app/api/stripe/checkout/route.ts
src/app/api/stripe/webhook/route.ts
src/app/dashboard/billing/page.tsx
```

---

## Phase 7: Polish & Utilities

### Commit 20: Utility Hooks
```
src/hooks/use-toast.ts
src/lib/server/routers/health.ts
src/lib/server/routers/index.ts (update)
```

### Commit 21: Finalize
```
# Any remaining files or configurations
# Environment variable examples
# Documentation updates
```

---

## Summary Statistics

- **Total Files in `/src`**: ~150+ files
- **UI Components**: 60+ files
- **Server Routers**: 9 routers
- **Client Queries**: 7 query files
- **Hooks**: 5 hooks
- **Pages**: 12+ pages
- **Components**: 10+ feature components

---

## Quick Reference: File Count by Category

| Category | Count | Location |
|----------|-------|----------|
| UI Components | 60+ | `src/components/ui/` |
| Auth Files | 7 | `src/components/auth/`, `src/lib/server/auth/`, `src/lib/server/routers/auth.ts` |
| Server Routers | 9 | `src/lib/server/routers/` |
| Client Queries | 7 | `src/lib/queries/` |
| Dashboard Pages | 7 | `src/app/dashboard/` |
| Hooks | 5 | `src/hooks/` |
| Feature Components | 10+ | `src/components/*/` |
| API Routes | 3 | `src/app/api/` |
| Types | 2 | `src/types/`, `src/lib/server/types.ts` |

---

## Notes

1. Some files are updated in multiple commits (like `routers/index.ts` and `queries/index.ts`)
2. The `globals.css` and `layout.tsx` may already exist in your target project - adapt accordingly
3. Database schema (`prisma/schema.prisma`) should be migrated separately or with Commit 3
4. Configuration files (package.json, tsconfig.json, etc.) should be handled separately

