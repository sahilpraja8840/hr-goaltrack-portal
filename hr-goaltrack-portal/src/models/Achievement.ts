import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema({
  goalId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Goal"
  },
  quarter: { 
    type: String, 
    enum: ["Q1", "Q2", "Q3", "Q4"], 
    required: true 
  },
  planned: { type: String, required: true },
  actual: { type: String },
  status: {
    type: String,
    enum: ["on-track", "delayed", "achieved", "behind"],
    default: "on-track"
  },
  comments: { type: String }
}, { timestamps: true });

const Achievement = mongoose.model("Achievement", achievementSchema);
export default Achievement;
