import mongoose from "mongoose";

const KeySchema = new mongoose.Schema({
  key: { type: String, unique: true },
  app: { type: String, default: "default" },
  createdBy: { type: String },
  used: { type: Boolean, default: false },
  assignedTo: { type: String, default: null },
  subscription: { type: String }, // "30d", "lifetime"
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Key || mongoose.model("Key", KeySchema);
