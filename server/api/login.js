import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { sendWebhook } from "../utils/webhook.js";
import { wrap } from "../utils/encrypt.js";

const router = Router();

router.post("/", async (req, res) => {
  const { username, password, hwid } = req.body || {};
  const user = await User.findOne({ username });
  if (!user) {
    await sendWebhook(`❌ Login failed (no user): ${username}`);
    return res.json({ success: false, message: "Invalid username" });
  }

  const passOk = await bcrypt.compare(password, user.password);
  if (!passOk) {
    await sendWebhook(`❌ Login failed (bad pass): ${username}`);
    return res.json({ success: false, message: "Invalid password" });
  }

  if (user.hwid && hwid && user.hwid !== hwid) {
    await sendWebhook(`⚠️ HWID mismatch: ${username}`);
    return res.json({ success: false, message: "HWID mismatch" });
  }

  if (!user.hwid && hwid) user.hwid = hwid;

  if (user.banned) {
    const payload = { success: false, message: `Banned: ${user.ban_reason}`, ban_expiry: user.ban_expiry };
    return res.json({ blob: wrap(payload) });
  }

  user.lastlogin = new Date();
  await user.save();

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "2h" });

  const payload = {
    success: true,
    message: "Login success",
    sessionid: token,
    info: {
      username: user.username,
      discord_id: user.discord_id || null,
      flagged: user.flagged,
      subscriptions: user.subscriptions || [],
      variables: Object.fromEntries(user.variables || [])
    }
  };
  await sendWebhook(`✅ Login: ${user.username}`);
  return res.json({ blob: wrap(payload) });
});

export default router;
