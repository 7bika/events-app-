import { Router } from "express"
import { signup, signin } from "../controllers/auth.controller"

const router = Router()

// routes for the auth

router.post("/signup", signup)
router.post("/signin", signin)

export default router
