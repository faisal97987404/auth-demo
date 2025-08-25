import mongoose from "mongoose";

const SubscriptionSchema = new mongoose.Schema({
  name: String,      // e.g. "30d", "lifetime"
  expiry: Date
}, { _id: false });

const UserSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  password: { type: String }, // bcrypt hash
  hwid: { type: String, default: null },
  discord_id: { type: String, default: null },
  flagged: { type: Boolean, default: false },
  banned: { type: Boolean, default: false },
  ban_reason: { type: String, default: null },
  ban_expiry: { type: Date, default: null },
  createdate: { type: Date, default: Date.now },
  lastlogin: { type: Date, default: null },
  subscriptions: [SubscriptionSchema],
  variables: { type: Map, of: String } // per-user variables
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
