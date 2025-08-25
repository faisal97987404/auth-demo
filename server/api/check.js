import { Router } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { wrap } from "../utils/encrypt.js";

const router = Router();

router.post("/", async (req, res) => {
  const { sessionid } = req.body || {};
  try {
    const decoded = jwt.verify(sessionid, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.json({ success: false, message: "Invalid session" });
    return res.json({ blob: wrap({ success: true, message: "Session valid", username: user.username }) });
  } catch {
    return res.json({ success: false, message: "Session expired" });
  }
});

export default router;
