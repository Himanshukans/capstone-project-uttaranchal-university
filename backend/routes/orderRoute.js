import express from "express";
import { Order } from "../models/orderModel.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route GET /api/orders/my-orders
// @desc get logged in user's orders
// @access Private
router.get("/my-orders", protect, async (req, res) => {
  try {
    // find orders for authenticated user
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    }); // sort by most recent orders first
    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route GET /api/orders/:id
// @desc get order details by order ID
// @access Private
router.get("/:id", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "user",
      "name email",
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // return the full order details
    res.json(order);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
