import { initTRPC, TRPCError } from '@trpc/server';
import type { Context } from './context';

const t = initTRPC.context<Context>().create();

export const router = t.router;
export const publicProcedure = t.procedure;

// Middleware to check if user is authenticated as admin
const isAdmin = t.middleware(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({
      code: 'UNAUTHORIZED',
      message: 'You must be logged in as an admin to perform this action',
    });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user, // Type-safe user
    },
  });
});

// Protected procedure for admin-only routes
export const adminProcedure = t.procedure.use(isAdmin);
