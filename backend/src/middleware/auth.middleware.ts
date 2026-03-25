import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

// auth middleware ( before the response arrives )

export interface AuthRequest extends Request {
  user?: { userId: number; role: string }
}

// protect routes middleware to verify JWT tokens
export const protect = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "No token provided" })
    return
  }

  const token = authHeader.split(" ")[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET!) as {
      userId: number
      role: string
    }
    req.user = decoded
    next()
  } catch {
    res.status(401).json({ message: "Invalid or expired token" })
  }
}
