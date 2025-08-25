import { Router } from "express";
import Variable from "../models/Variable.js";
import { wrap } from "../utils/encrypt.js";

const router = Router();

router.post("/", async (req, res) => {
  const { action, name, value, app = "default" } = req.body || {};

  if (action === "get") {
    const variable = await Variable.findOne({ name, app });
    if (!variable) return res.json({ success: false, message: "Not found" });
    return res.json({ blob: wrap({ success: true, value: variable.value }) });
  }

  if (action === "set") {
    await Variable.updateOne({ name, app }, { $set: { value } }, { upsert: true });
    return res.json({ blob: wrap({ success: true, message: `${name} updated` }) });
  }

  return res.json({ success: false, message: "Invalid action" });
});

export default router;
