import { Router } from "express";
import Key from "../models/Key.js";
import User from "../models/User.js";
import { wrap } from "../utils/encrypt.js";

const router = Router();

/**
 * POST /api/key/redeem
 * body: { username, key }
 */
router.post("/redeem", async (req, res) => {
  const { username, key } = req.body || {};
  const dbKey = await Key.findOne({ key });
  if (!dbKey) return res.json({ success: false, message: "Invalid key" });
  if (dbKey.used) return res.json({ success: false, message: "Key already used" });

  const user = await User.findOne({ username });
  if (!user) return res.json({ success: false, message: "User not found" });

  // Compute expiry
  const expiry = new Date();
  if (dbKey.subscription === "30d") expiry.setDate(expiry.getDate() + 30);
  else if (dbKey.subscription === "7d") expiry.setDate(expiry.getDate() + 7);
  else if (dbKey.subscription === "lifetime") expiry.setFullYear(expiry.getFullYear() + 100);

  user.subscriptions.push({ name: dbKey.subscription, expiry });
  await user.save();

  dbKey.used = true;
  dbKey.assignedTo = username;
  await dbKey.save();

  return res.json({ blob: wrap({ success: true, message: "Key redeemed", subscription: dbKey.subscription, expiry }) });
});

/**
 * POST /api/key/create
 * body: { count, subscription, createdBy }
 * NOTE: In production add admin auth.
 */
router.post("/create", async (req, res) => {
  const { count = 1, subscription = "30d", createdBy = "admin" } = req.body || {};
  const list = [];
  for (let i = 0; i < count; i++) {
    const k = Math.random().toString(36).slice(2, 6).toUpperCase() + "-" +
              Math.random().toString(36).slice(2, 6).toUpperCase() + "-" +
              Math.random().toString(36).slice(2, 6).toUpperCase();
    list.push({ key: k, subscription, createdBy });
  }
  await Key.insertMany(list);
  return res.json({ success: true, keys: list });
});

export default router;
