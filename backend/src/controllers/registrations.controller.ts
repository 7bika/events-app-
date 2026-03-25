import { Response } from "express"
import pool from "../db"
import { AuthRequest } from "../middleware/auth.middleware"

// registration controller

// register to an event ( protected )
export const registerToEvent = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId
  const eventId = req.params.eventId
  try {
    const result = await pool.query(
      "INSERT INTO registrations (user_id, event_id) VALUES ($1, $2) RETURNING *",
      [userId, eventId],
    )
    res.status(201).json(result.rows[0])
  } catch {
    res.status(400).json({ message: "Already registered or event not found" })
  }
}
