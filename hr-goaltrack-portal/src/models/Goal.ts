import mongoose from "mongoose";

const goalSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User"
  },
  title: { type: String, required: true },
  description: { type: String },
  thrustArea: { type: String },
  uom: { type: String },
  target: { type: String, required: true },
  weightage: { type: Number, required: true, min: 0, max: 100 },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  },
  locked: { type: Boolean, default: false },
  managerFeedback: { type: String }
}, { timestamps: true });

const Goal = mongoose.model("Goal", goalSchema);
export default Goal;
