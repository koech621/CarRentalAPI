// src/routes/carRoutes.ts
import express from "express";
import * as carController from "../controllers/carController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();
console.log("carController:", carController);
console.log("verifyToken:", verifyToken);


/**
 * ROUTE SUMMARY:
 * GET    /api/cars          → Get all cars
 * GET    /api/cars/:id      → Get a single car by ID
 * POST   /api/cars          → Add a new car
 * PUT    /api/cars/:id      → Update an existing car
 * DELETE /api/cars/:id      → Delete a car
 *
 * All routes are protected by JWT authentication.
 */

router.get("/", verifyToken, carController.getCars);
router.get("/:id", verifyToken, carController.getCar);
router.post("/", verifyToken, carController.createCar);
router.put("/:id", verifyToken, carController.updateCar);
router.delete("/:id", verifyToken, carController.deleteCar);

export default router;
