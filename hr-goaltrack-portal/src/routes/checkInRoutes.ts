import express from "express";
import { 
  createCheckIn, 
  getGoalCheckIns, 
  getTeamCheckIns 
} from "../controllers/checkInController";
import { protect, authorize } from "../middleware/authMiddleware";

const router = express.Router();

router.route("/")
  .get(protect, authorize("admin", "manager"), getTeamCheckIns)
  .post(protect, authorize("admin", "manager"), createCheckIn);

router.route("/goal/:goalId")
  .get(protect, getGoalCheckIns);

export default router;
