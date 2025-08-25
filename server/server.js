/**
 * Express server wiring all API routes.
 * Run: npm install && npm run dev
 */
import express from "express";
import dotenv from "dotenv";
import dbConnect from "./utils/db.js";

// Routers
import initRouter from "./api/init.js";
import loginRouter from "./api/login.js";
import registerRouter from "./api/register.js";
import checkRouter from "./api/check.js";
import keyRouter from "./api/key.js";
import subsRouter from "./api/subs.js";
import varsRouter from "./api/vars.js";
import userVarsRouter from "./api/user-vars.js";
import adminRouter from "./api/admin.js";

dotenv.config();
await dbConnect();

const app = express();
app.use(express.json());

app.get("/", (_req, res) => res.send("Auth System Server is running."));

// Mount API routes
app.use("/api/init", initRouter);
app.use("/api/login", loginRouter);
app.use("/api/register", registerRouter);
app.use("/api/check", checkRouter);
app.use("/api/key", keyRouter);
app.use("/api/subs", subsRouter);
app.use("/api/vars", varsRouter);
app.use("/api/user-vars", userVarsRouter);
app.use("/api/admin", adminRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server listening on http://localhost:${PORT}`));
