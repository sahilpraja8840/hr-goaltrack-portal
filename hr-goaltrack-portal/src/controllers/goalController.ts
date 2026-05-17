import { Request, Response } from "express";
import User from "../models/User";
import Goal from "../models/Goal";
import Achievement from "../models/Achievement";
import { AuthRequest } from "../middleware/authMiddleware";

export const getGoals = async (req: AuthRequest, res: Response) => {
  const goals = await Goal.find({ employeeId: req.user._id });
  res.json(goals);
};

export const createGoal = async (req: AuthRequest, res: Response) => {
  const { title, description, thrustArea, uom, target, weightage } = req.body;

  // Validation: Min weightage 10%
  if (weightage < 10) {
    return res.status(400).json({ message: "Minimum weightage for a goal must be 10%" });
  }

  // Validation: Max 8 goals
  const goalCount = await Goal.countDocuments({ employeeId: req.user._id });
  if (goalCount >= 8) {
    return res.status(400).json({ message: "Maximum of 8 goals allowed" });
  }

  const goal = new Goal({
    employeeId: req.user._id,
    title,
    description,
    thrustArea,
    uom,
    target,
    weightage
  });

  const createdGoal = await goal.save();
  res.status(201).json(createdGoal);
};

export const updateGoal = async (req: AuthRequest, res: Response) => {
  const goal = await Goal.findById(req.params.id);

  if (goal) {
    if (goal.employeeId.toString() !== req.user._id.toString() && req.user.role !== "admin" && req.user.role !== "manager") {
      return res.status(403).json({ message: "Not authorized to update this goal" });
    }

    goal.title = req.body.title || goal.title;
    goal.description = req.body.description || goal.description;
    goal.thrustArea = req.body.thrustArea || goal.thrustArea;
    goal.uom = req.body.uom || goal.uom;
    goal.target = req.body.target || goal.target;
    goal.weightage = req.body.weightage || goal.weightage;
    goal.status = req.body.status || goal.status;
    goal.locked = req.body.locked !== undefined ? req.body.locked : goal.locked;

    const updatedGoal = await goal.save();
    res.json(updatedGoal);
  } else {
    res.status(404).json({ message: "Goal not found" });
  }
};

export const deleteGoal = async (req: AuthRequest, res: Response) => {
  const goal = await Goal.findById(req.params.id);

  if (goal) {
    if (goal.employeeId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this goal" });
    }

    await goal.deleteOne();
    res.json({ message: "Goal removed" });
  } else {
    res.status(404).json({ message: "Goal not found" });
  }
};

export const getManagerTeamGoals = async (req: AuthRequest, res: Response) => {
  // Find users who report to this manager
  const teamMembers = await User.find({ managerId: req.user._id }).select("_id");
  const memberIds = teamMembers.map(m => m._id);

  const goals = await Goal.find({ employeeId: { $in: memberIds } }).populate("employeeId", "name email department");
  res.json(goals);
};

export const approveGoal = async (req: AuthRequest, res: Response) => {
  const goal = await Goal.findById(req.params.id);

  if (goal) {
    goal.status = "approved";
    goal.locked = true;
    const updatedGoal = await goal.save();
    res.json(updatedGoal);
  } else {
    res.status(404).json({ message: "Goal not found" });
  }
};

export const rejectGoal = async (req: AuthRequest, res: Response) => {
  const goal = await Goal.findById(req.params.id);

  if (goal) {
    goal.status = "rejected";
    goal.locked = false; // Unlock so employee can edit
    goal.managerFeedback = req.body.feedback || goal.managerFeedback;
    const updatedGoal = await goal.save();
    res.json(updatedGoal);
  } else {
    res.status(404).json({ message: "Goal not found" });
  }
};

export const addGoalFeedback = async (req: AuthRequest, res: Response) => {
  const goal = await Goal.findById(req.params.id);

  if (goal) {
    goal.managerFeedback = req.body.feedback;
    const updatedGoal = await goal.save();
    res.json(updatedGoal);
  } else {
    res.status(404).json({ message: "Goal not found" });
  }
};

export const submitGoals = async (req: AuthRequest, res: Response) => {
  const goals = await Goal.find({ employeeId: req.user._id });
  
  if (goals.length === 0) {
    return res.status(400).json({ message: "No goals to submit" });
  }

  // Validation: Total weightage must be 100%
  const totalWeightage = goals.reduce((sum, goal) => sum + goal.weightage, 0);
  if (totalWeightage !== 100) {
    return res.status(400).json({ message: `Total weightage must be exactly 100%. Current total: ${totalWeightage}%` });
  }

  // Lock all goals and set status to pending or submitted
  await Goal.updateMany(
    { employeeId: req.user._id },
    { $set: { locked: true, status: "pending" } }
  );

  res.json({ message: "Goals submitted successfully and locked for review" });
};

export const updateQuarterlyAchievement = async (req: AuthRequest, res: Response) => {
  const { goalId, quarter, actual, status, comments, planned } = req.body;

  const goal = await Goal.findById(goalId);
  if (!goal) {
    return res.status(404).json({ message: "Goal not found" });
  }

  if (goal.employeeId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized to update achievement for this goal" });
  }

  let achievement = await Achievement.findOne({ goalId, quarter });

  if (achievement) {
    achievement.actual = actual || achievement.actual;
    achievement.status = status || achievement.status;
    achievement.comments = comments || achievement.comments;
    achievement.planned = planned || achievement.planned;
    await achievement.save();
  } else {
    achievement = await Achievement.create({
      goalId,
      quarter,
      planned,
      actual,
      status,
      comments
    });
  }

  res.json(achievement);
};

export const getGoalAchievements = async (req: AuthRequest, res: Response) => {
  const achievements = await Achievement.find({ goalId: req.params.goalId });
  res.json(achievements);
};

export const getUserAchievements = async (req: AuthRequest, res: Response) => {
  const goals = await Goal.find({ employeeId: req.user._id }).select("_id");
  const goalIds = goals.map(g => g._id);
  const achievements = await Achievement.find({ goalId: { $in: goalIds } }).populate("goalId", "title");
  res.json(achievements);
};

export const getManagerTeamAchievements = async (req: AuthRequest, res: Response) => {
  const teamMembers = await User.find({ managerId: req.user._id }).select("_id");
  const memberIds = teamMembers.map(m => m._id);
  const goals = await Goal.find({ employeeId: { $in: memberIds } }).select("_id");
  const goalIds = goals.map(g => g._id);
  const achievements = await Achievement.find({ goalId: { $in: goalIds } })
    .populate({
      path: "goalId",
      select: "title employeeId",
      populate: { path: "employeeId", select: "name" }
    })
    .sort({ createdAt: -1 });
  res.json(achievements);
};
