import { Router } from "express"
import {
  getEvents,
  createEvent,
  deleteEvent,
  getEventClients,
} from "../controllers/events.controller"
import { protect } from "../middleware/auth.middleware"

const router = Router()

// routes for the events

router.get("/", getEvents)
router.post("/", protect, createEvent)
router.delete("/:id", protect, deleteEvent)
router.get("/:id/clients", protect, getEventClients)

export default router
