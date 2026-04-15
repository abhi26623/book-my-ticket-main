import { Router } from "express";
import * as Controller from "./seats.controller.js";
import { authenticate } from "../auth/auth.middleware.js";

const router = Router();

// Public — anyone can view seats
router.get("/", Controller.getAllSeats);

// Protected — only logged-in users can book
router.put("/book/:id", authenticate, Controller.bookSeat);

export default router;
