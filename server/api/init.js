import { Router } from "express";
import { wrap } from "../utils/encrypt.js";

const router = Router();

/**
 * Init endpoint:
 * - Validates version
 * - Returns session seed + MOTD + update url
 */
router.post("/", async (req, res) => {
  const { name, ownerid, secret, ver } = req.body || {};
  const ok = (name === process.env.APP_NAME &&
              ownerid === process.env.APP_OWNERID &&
              secret === process.env.APP_SECRET);
  if (!ok) {
    return res.json({ success: false, message: "Invalid app credentials" });
  }

  if (ver !== process.env.APP_VERSION) {
    return res.json({ success: false, message: "New Update Found", update: process.env.UPDATE_URL });
  }

  const payload = {
    success: true,
    sessionid: "sess_" + Date.now(),
    motd: process.env.MOTD,
    version: process.env.APP_VERSION,
    update: process.env.UPDATE_URL
  };

  // "Encrypt" (wrapped) response
  return res.json({ blob: wrap(payload) });
});

export default router;
