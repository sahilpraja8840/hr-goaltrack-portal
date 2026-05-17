import mongoose from "mongoose";

const checkInSchema = new mongoose.Schema({
  goalId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Goal"
  },
  managerId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User"
  },
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User"
  },
  checkInDate: { type: Date, default: Date.now },
  notes: { type: String, required: true },
  nextSteps: { type: String }
}, { timestamps: true });

const CheckIn = mongoose.model("CheckIn", checkInSchema);
export default CheckIn;
