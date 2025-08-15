import { Router } from "express";
import {
  startOrder,
  getOrderStatus,
  getAllOrders,
} from "../controllers/Order.controller.js";

const router = Router();

// Create order (workflow start)
router.post("/", startOrder);

// Get order status by workflowId
router.get("/:workflowId", getOrderStatus);

// Get all orders
router.get("/", getAllOrders);

export default router;
