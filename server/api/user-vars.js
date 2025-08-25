import { Router } from "express";
import User from "../models/User.js";
import { wrap } from "../utils/encrypt.js";

const router = Router();

/**
 * body: { action: "set"|"get", username, varName, varValue? }
 */
router.post("/", async (req, res) => {
  const { action, username, varName, varValue } = req.body || {};
  const user = await User.findOne({ username });
  if (!user) return res.json({ success: false, message: "User not found" });

  if (action === "set") {
    user.variables.set(varName, String(varValue ?? ""));
    await user.save();
    return res.json({ blob: wrap({ success: true, message: `Variable ${varName} set` }) });
  }

  if (action === "get") {
    const value = user.variables.get(varName);
    return res.json({ blob: wrap({ success: true, varName, value: value ?? null }) });
  }

  return res.json({ success: false, message: "Invalid action" });
});

export default router;
