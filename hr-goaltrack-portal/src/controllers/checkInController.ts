import { Response } from "express";
import CheckIn from "../models/CheckIn";
import Goal from "../models/Goal";
import { AuthRequest } from "../middleware/authMiddleware";

export const createCheckIn = async (req: AuthRequest, res: Response) => {
  const { goalId, notes, nextSteps } = req.body;

  const goal = await Goal.findById(goalId);
  if (!goal) {
    return res.status(404).json({ message: "Goal not found" });
  }

  const checkIn = await CheckIn.create({
    goalId,
    managerId: req.user._id,
    employeeId: goal.employeeId,
    notes,
    nextSteps
  });

  res.status(201).json(checkIn);
};

export const getGoalCheckIns = async (req: AuthRequest, res: Response) => {
  const checkIns = await CheckIn.find({ goalId: req.params.goalId }).sort({ checkInDate: -1 });
  res.json(checkIns);
};

export const getTeamCheckIns = async (req: AuthRequest, res: Response) => {
  const checkIns = await CheckIn.find({ managerId: req.user._id }).populate("employeeId", "name email").populate("goalId", "title");
  res.json(checkIns);
};
