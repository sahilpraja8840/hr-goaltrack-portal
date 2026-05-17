import express from "express";
import { 
  getGoals, 
  createGoal, 
  updateGoal, 
  deleteGoal, 
  getManagerTeamGoals,
  submitGoals,
  updateQuarterlyAchievement,
  getGoalAchievements,
  getUserAchievements,
  approveGoal,
  rejectGoal,
  addGoalFeedback,
  getManagerTeamAchievements
} from "../controllers/goalController";
import { protect, authorize } from "../middleware/authMiddleware";

const router = express.Router();

router.route("/")
  .get(protect, getGoals)
  .post(protect, createGoal);

router.route("/submit")
  .post(protect, submitGoals);

router.route("/achievements")
  .post(protect, updateQuarterlyAchievement);

router.route("/achievements/user")
  .get(protect, getUserAchievements);

router.route("/achievements/team")
  .get(protect, authorize("admin", "manager"), getManagerTeamAchievements);

router.route("/achievements/:goalId")
  .get(protect, getGoalAchievements);

router.route("/team")
  .get(protect, authorize("admin", "manager"), getManagerTeamGoals);

router.route("/:id")
  .put(protect, updateGoal)
  .delete(protect, deleteGoal);

router.route("/:id/approve")
  .put(protect, authorize("admin", "manager"), approveGoal);

router.route("/:id/reject")
  .put(protect, authorize("admin", "manager"), rejectGoal);

router.route("/:id/feedback")
  .post(protect, authorize("admin", "manager"), addGoalFeedback);

export default router;
