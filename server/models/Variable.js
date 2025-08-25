import mongoose from "mongoose";

const VariableSchema = new mongoose.Schema({
  name: { type: String, unique: true },
  value: { type: String },
  app: { type: String, default: "default" }
});

export default mongoose.models.Variable || mongoose.model("Variable", VariableSchema);
