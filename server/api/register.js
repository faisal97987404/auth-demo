import { Router } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { wrap } from "../utils/encrypt.js";

const router = Router();

router.post("/", async (req, res) => {
  const { username, password, hwid } = req.body || {};
  if (!username || !password) {
    return res.json({ success: false, message: "username & password required" });
  }
  const exists = await User.findOne({ username });
  if (exists) return res.json({ success: false, message: "Username already exists" });

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, password: hash, hwid: hwid || null });
  const payload = { success: true, message: "User registered", username: user.username };
  return res.json({ blob: wrap(payload) });
});

export default router;
