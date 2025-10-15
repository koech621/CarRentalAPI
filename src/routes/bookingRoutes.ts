import express from "express";
import * as bookingController from "../controllers/bookingController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ROUTE SUMMARY:
 * GET    /api/bookings          → Get all bookings
 * GET    /api/bookings/:id      → Get a single booking
 * POST   /api/bookings          → Create new booking
 * PUT    /api/bookings/:id      → Update booking
 * DELETE /api/bookings/:id      → Delete booking
 *
 * All routes are protected by JWT.
 */

router.get("/", verifyToken, bookingController.getBookings);
router.get("/:id", verifyToken, bookingController.getBooking);
router.post("/", verifyToken, bookingController.createBooking);
router.put("/:id", verifyToken, bookingController.updateBooking);
router.delete("/:id", verifyToken, bookingController.deleteBooking);

export default router;
