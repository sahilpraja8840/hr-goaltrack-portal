import express from "express";
import { 
  getAllUsers, 
  updateUser, 
  deleteUser, 
  unlockGoal, 
  getGoalStatistics, 
  getAuditLogs,
  createCycle,
  getCycles,
  updateCycle,
  createUser
} from "../controllers/adminController";
import { protect, authorize } from "../middleware/authMiddleware";

const router = express.Router();

// All admin routes are protected and authorized for admin role
router.use(protect, authorize("admin"));

router.route("/users")
  .get(getAllUsers)
  .post(createUser);

router.route("/users/:id")
  .put(updateUser)
  .delete(deleteUser);

router.put("/goals/:id/unlock", unlockGoal);

router.get("/reports/stats", getGoalStatistics);

router.get("/audit-logs", getAuditLogs);

router.route("/cycles")
  .get(getCycles)
  .post(createCycle);

router.route("/cycles/:id")
  .put(updateCycle);

export default router;
