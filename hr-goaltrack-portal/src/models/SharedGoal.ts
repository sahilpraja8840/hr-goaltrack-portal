import mongoose from "mongoose";

const sharedGoalSchema = new mongoose.Schema({
  primaryOwner: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User"
  },
  employees: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }],
  goalId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Goal"
  }
}, { timestamps: true });

const SharedGoal = mongoose.model("SharedGoal", sharedGoalSchema);
export default SharedGoal;
