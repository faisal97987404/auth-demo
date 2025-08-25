import { Router } from "express";
import User from "../models/User.js";
import { wrap } from "../utils/encrypt.js";

const router = Router();

/**
 * Extend subscription by days
 * body: { username, subName, days }
 */
router.post("/extend", async (req, res) => {
  const { username, subName, days = 30 } = req.body || {};
  const user = await User.findOne({ username });
  if (!user) return res.json({ success: false, message: "User not found" });

  const sub = user.subscriptions.find(s => s.name === subName);
  const now = new Date();
  if (!sub) {
    user.subscriptions.push({ name: subName, expiry: new Date(now.getTime() + days*86400000) });
  } else {
    const base = sub.expiry && new Date(sub.expiry) > now ? new Date(sub.expiry) : now;
    sub.expiry = new Date(base.getTime() + days*86400000);
  }
  await user.save();
  return res.json({ blob: wrap({ success: true, message: "Subscription extended", subscriptions: user.subscriptions }) });
});

export default router;
