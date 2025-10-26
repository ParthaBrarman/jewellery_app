import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema({
  paddingTop: { type: Number, default: 50 },
  paddingBottom: { type: Number, default: 50 }
});

export default mongoose.model("Settings", settingsSchema);
