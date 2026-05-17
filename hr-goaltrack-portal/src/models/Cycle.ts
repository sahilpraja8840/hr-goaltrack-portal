import mongoose from "mongoose";

const cycleSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., "Annual Performance Cycle 2024"
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  isActive: { type: Boolean, default: false },
  status: { 
    type: String, 
    enum: ["planning", "active", "review", "completed"], 
    default: "planning" 
  }
}, { timestamps: true });

const Cycle = mongoose.model("Cycle", cycleSchema);
export default Cycle;
