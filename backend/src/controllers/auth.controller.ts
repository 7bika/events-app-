import { Request, Response } from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import pool from "../db"

// auth controller

const generateTokens = (userId: number, role: string) => {
  const accessToken = jwt.sign(
    { userId, role },
    process.env.JWT_ACCESS_SECRET as string,
    { expiresIn: "15m" }, // expires in 15 minutes
  )
  const refreshToken = jwt.sign(
    { userId, role },
    process.env.JWT_REFRESH_SECRET as string,
    { expiresIn: "7d" }, // expires in 7 days
  )
  return { accessToken, refreshToken }
}

export const signup = async (req: Request, res: Response) => {
  const { name, email, password } = req.body // get the data from the request body
  try {
    const existing = await pool.query("SELECT id FROM users WHERE email = $1", [
      email,
    ])
    if (existing.rows.length > 0) {
      res.status(400).json({ message: "Email already in use" })
      return
    }
    const hashed = await bcrypt.hash(password, 10) // hash the password
    const result = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email, role",
      [name, email, hashed],
    )
    const user = result.rows[0]
    const tokens = generateTokens(user.id, user.role)
    res.status(201).json({ user, ...tokens })
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}

export const signin = async (req: Request, res: Response) => {
  const { email, password } = req.body
  try {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ])
    const user = result.rows[0]
    if (!user) {
      res.status(400).json({ message: "Invalid credentials" })
      return
    }
    const match = await bcrypt.compare(password, user.password) // compare the provided password with the hashed password in the database

    if (!match) {
      res.status(400).json({ message: "Invalid credentials" })
      return
    }
    const tokens = generateTokens(user.id, user.role) // generate JWT tokens
    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      ...tokens,
    })
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}
