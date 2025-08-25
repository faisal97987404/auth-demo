import { Router } from "express";
import User from "../models/User.js";
import { wrap } from "../utils/encrypt.js";

const router = Router();

/**
 * NOTE: Add proper admin auth/token in production.
 * body: { action, username, reason?, expiry?, flag? }
 */
router.post("/", async (req, res) => {
  const { action, username, reason, expiry, flag } = req.body || {};

  if (action === "ban") {
    await User.updateOne(
      { username },
      { $set: { banned: true, ban_reason: reason || "policy", ban_expiry: expiry ? new Date(expiry) : null } }
    );
    return res.json({ blob: wrap({ success: true, message: `${username} banned` }) });
  }

  if (action === "unban") {
    await User.updateOne(
      { username },
      { $set: { banned: false, ban_reason: null, ban_expiry: null } }
    );
    return res.json({ blob: wrap({ success: true, message: `${username} unbanned` }) });
  }

  if (action === "flag") {
    await User.updateOne({ username }, { $set: { flagged: !!flag } });
    return res.json({ blob: wrap({ success: true, message: `${username} flag=${!!flag}` }) });
  }

  if (action === "reset-hwid") {
    await User.updateOne({ username }, { $set: { hwid: null } });
    return res.json({ blob: wrap({ success: true, message: `${username} HWID reset` }) });
  }

  if (action === "list-users") {
    const users = await User.find({}, { password: 0 }).lean();
    return res.json({ blob: wrap({ success: true, users }) });
  }

  return res.json({ success: false, message: "Invalid action" });
});

export default router;
