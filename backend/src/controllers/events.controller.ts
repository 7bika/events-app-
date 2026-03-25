import { Request, Response } from "express"
import pool from "../db"

// events controller

//get events
export const getEvents = async (_req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM events ORDER BY date ASC")
  res.json(result.rows)
}

//create events
export const createEvent = async (req: Request, res: Response) => {
  const { title, description, date, location } = req.body
  const result = await pool.query(
    "INSERT INTO events (title, description, date, location) VALUES ($1, $2, $3, $4) RETURNING *",
    [title, description, date, location],
  )
  res.status(201).json(result.rows[0])
}

//delete events
export const deleteEvent = async (req: Request, res: Response) => {
  await pool.query("DELETE FROM events WHERE id = $1", [req.params.id])
  res.json({ message: "Event deleted" })
}

// get clients registered for an event
export const getEventClients = async (req: Request, res: Response) => {
  const result = await pool.query(
    `SELECT users.id, users.name, users.email, registrations.registered_at
     FROM registrations
     JOIN users ON registrations.user_id = users.id
     WHERE registrations.event_id = $1`,
    [req.params.id],
  )
  res.json(result.rows)
}
