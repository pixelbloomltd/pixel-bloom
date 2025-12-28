import { createTRPCReact } from '@trpc/react-query';
import { httpBatchLink } from '@trpc/client';
import type { AppRouter } from '../../../server/trpc/router';

export const trpc = createTRPCReact<AppRouter>();

// Get admin token from localStorage
export function getAdminToken(): string | null {
  return localStorage.getItem('adminToken');
}

// Set admin token in localStorage
export function setAdminToken(token: string): void {
  localStorage.setItem('adminToken', token);
}

// Remove admin token from localStorage
export function removeAdminToken(): void {
  localStorage.removeItem('adminToken');
}

// Create tRPC client
export function createTRPCClient() {
  return trpc.createClient({
    links: [
      httpBatchLink({
        url: '/api/trpc',
        headers() {
          const token = getAdminToken();
          return token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {};
        },
      }),
    ],
  });
}
