import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../lib/env';

interface JwtPayload {
  id: string;
  email: string;
}

declare module 'express' {
  interface Request {
    user?: JwtPayload;
  }
}

export const authenticateJWT = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const token = authHeader.split(' ')[1];

    jwt.verify(token, env.JWT_SECRET, (err: jwt.VerifyErrors | null, decoded: unknown) => {
      if (err) {
        return res.sendStatus(403);
      }
      
      const user = decoded as JwtPayload;
      req.user = user;
      next();
    });
  } else {
    res.sendStatus(401);
  }
};
