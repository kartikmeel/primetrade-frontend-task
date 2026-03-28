import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// We need to tell TypeScript what our custom Request object looks like
export interface AuthRequest extends Request {
  user?: { userId: string; role: string };
}

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_primetrade_key_for_development';

// 1. Check if the user is logged in (Has a valid token)
export const authenticate = (req: AuthRequest, res: Response, next: NextFunction): any => {
  // Grab the token from the headers (Looks like: "Bearer eyJhbGciOiJIUz...")
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Verify the token is real and hasn't expired
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; role: string };
    
    // Attach the user's ID and Role to the request so the next functions can use it
    req.user = decoded; 
    next(); // Security check passed, let them through!
  } catch (error) {
    res.status(401).json({ error: 'Invalid or expired token.' });
  }
};

// 2. Check if the user has the right Role (e.g., ADMIN only)
export const authorizeRole = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): any => {
    // If they aren't logged in, or their role isn't in the allowed list, reject them
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied. Insufficient permissions.' });
    }
    next(); // Role check passed!
  };
};