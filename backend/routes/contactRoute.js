import express from "express";
import { Contact } from "../models/contactModel.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route POST /api/contact
// @desc Save a new contact message (Public)
// @access Public
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newMessage = await Contact.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      message: "Message sent successfully",
      data: newMessage,
    });
  } catch (error) {
    console.error("Contact POST error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route GET /api/contact
// @desc Get all contact messages (Admin only)
// @access Private/Admin
router.get("/", protect, admin, async (req, res) => {
  try {
    const messages = await Contact.find({}).sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    console.error("Contact GET error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route PATCH /api/contact/:id/read
// @desc Mark a message as read/unread (Admin only)
// @access Private/Admin
router.patch("/:id/read", protect, admin, async (req, res) => {
  try {
    const msg = await Contact.findById(req.params.id);
    if (!msg) {
      return res.status(404).json({ message: "Message not found" });
    }
    msg.isRead = !msg.isRead;
    const updated = await msg.save();
    res.json(updated);
  } catch (error) {
    console.error("Contact PATCH error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route DELETE /api/contact/:id
// @desc Delete a contact message (Admin only)
// @access Private/Admin
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const msg = await Contact.findById(req.params.id);
    if (!msg) {
      return res.status(404).json({ message: "Message not found" });
    }
    await msg.deleteOne();
    res.json({ message: "Message deleted" });
  } catch (error) {
    console.error("Contact DELETE error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
