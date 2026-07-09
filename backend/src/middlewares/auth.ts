import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface TokenPayload {
  id: string;
  role: string;
  organizationId: string;
}

export default function auth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: 'Token not provided.',
    });
  }

  const [, token] = authHeader.split(' ');

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);

    const { id, role, organizationId } = decoded as TokenPayload;

    req.user = {
      id,
      role,
      organizationId,
    };

    return next();
  } catch {
    return res.status(401).json({
      message: 'Invalid token',
    });
  }
}
