import { Router } from "express"
import { registerToEvent } from "../controllers/registrations.controller"
import { protect } from "../middleware/auth.middleware"

const router = Router()

// route for the event id ( protected )

router.post("/:eventId", protect, registerToEvent)

export default router
