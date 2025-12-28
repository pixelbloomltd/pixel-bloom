import type { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { db } from '../db';
import { adminUsers } from '../db/schema';
import { eq } from 'drizzle-orm';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export interface AdminUser {
  id: number;
  username: string;
  email: string | null;
  role: string | null;
}

export interface Context {
  req: Request;
  res: Response;
  user?: AdminUser;
  db: typeof db;
}

export async function createContext({ req, res }: { req: Request; res: Response }): Promise<Context> {
  // Check for admin JWT token in Authorization header
  const authHeader = req.headers.authorization;
  let user: AdminUser | undefined;

  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { userId: number };
      
      // Fetch user from database
      const adminUser = db
        .select({
          id: adminUsers.id,
          username: adminUsers.username,
          email: adminUsers.email,
          role: adminUsers.role,
        })
        .from(adminUsers)
        .where(eq(adminUsers.id, decoded.userId))
        .get();

      if (adminUser) {
        user = adminUser;
      }
    } catch (error) {
      // Token invalid or expired
      console.error('Invalid token:', error);
    }
  }

  return {
    req,
    res,
    user,
    db,
  };
}

export function generateToken(userId: number): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
}
