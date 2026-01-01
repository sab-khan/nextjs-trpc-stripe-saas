import { router } from "../trpc";
import { authRouter } from "./auth";
import { usersRouter } from "./users";
import { organizationsRouter } from "./organizations";
import { subscriptionsRouter } from "./subscriptions";
import { projectsRouter } from "./projects";
import healthRouter from "./health";

export const appRouter = router({
  auth: authRouter,
  users: usersRouter,
  organizations: organizationsRouter,
  subscriptions: subscriptionsRouter,
  projects: projectsRouter,
  health: healthRouter,
});

export type AppRouter = typeof appRouter;
