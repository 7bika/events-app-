import { Pool } from "pg"
import dotenv from "dotenv"

dotenv.config()

// database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // required for Neon
})

export default pool
