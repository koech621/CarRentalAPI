import express from "express";
import * as locationController from "../controllers/locationController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, locationController.getLocations);
router.get("/:id", verifyToken, locationController.getLocation);
router.post("/", verifyToken, locationController.createLocation);
router.put("/:id", verifyToken, locationController.updateLocation);
router.delete("/:id", verifyToken, locationController.deleteLocation);

export default router;
