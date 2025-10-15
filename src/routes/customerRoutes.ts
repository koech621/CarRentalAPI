import express from "express";
import * as customerController from "../controllers/customerController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, customerController.getCustomers);
router.get("/:id", verifyToken, customerController.getCustomer);
router.post("/", verifyToken, customerController.createCustomer);
router.put("/:id", verifyToken, customerController.updateCustomer);
router.delete("/:id", verifyToken, customerController.deleteCustomer);

export default router;
