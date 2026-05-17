import { Request, Response } from "express";
import User from "../models/User";
import Goal from "../models/Goal";
import AuditLog from "../models/AuditLog";
import Cycle from "../models/Cycle";

// User Management
export const getAllUsers = async (req: Request, res: Response) => {
  const users = await User.find().select("-password").sort({ name: 1 });
  res.json(users);
};

export const createUser = async (req: Request, res: Response) => {
  const { name, email, password, role, department, managerId } = req.body;
  
  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const user = await User.create({
    name,
    email,
    password,
    role,
    department,
    managerId: managerId || undefined
  });

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department
  });
};

export const updateUser = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);
  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.role = req.body.role || user.role;
    user.managerId = req.body.managerId || user.managerId;
    user.department = req.body.department || user.department;
    
    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      department: updatedUser.department
    });
  } else {
    res.status(404).json({ message: "User not found" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);
  if (user) {
    await user.deleteOne();
    res.json({ message: "User removed" });
  } else {
    res.status(404).json({ message: "User not found" });
  }
};

// Unlock Goals
export const unlockGoal = async (req: Request, res: Response) => {
  const goal = await Goal.findById(req.params.id);
  if (goal) {
    goal.locked = false;
    await goal.save();
    
    // Log action
    await AuditLog.create({
      userId: (req as any).user._id,
      action: "UNLOCK_GOAL",
      oldValue: { locked: true },
      newValue: { locked: false },
    });

    res.json({ message: "Goal unlocked successfully" });
  } else {
    res.status(404).json({ message: "Goal not found" });
  }
};

// Reports
export const getGoalStatistics = async (req: Request, res: Response) => {
  const totalGoals = await Goal.countDocuments();
  const pendingGoals = await Goal.countDocuments({ status: "pending" });
  const approvedGoals = await Goal.countDocuments({ status: "approved" });
  const rejectedGoals = await Goal.countDocuments({ status: "rejected" });
  
  const completionRateRes = await Goal.aggregate([
    { $match: { status: "approved" } },
    { $group: { _id: null, avgProgress: { $avg: "$progress" } } }
  ]);
  
  const completionRate = completionRateRes.length > 0 ? Math.round(completionRateRes[0].avgProgress) : 0;

  res.json({
    totalGoals,
    pendingGoals,
    approvedGoals,
    rejectedGoals,
    completionRate
  });
};

// Audit Logs
export const getAuditLogs = async (req: Request, res: Response) => {
  const logs = await AuditLog.find()
    .sort({ timestamp: -1 })
    .populate("userId", "name email");
  res.json(logs);
};

// Cycle Configuration
export const createCycle = async (req: Request, res: Response) => {
  const { name, startDate, endDate, isActive, status } = req.body;
  const cycle = await Cycle.create({ name, startDate, endDate, isActive, status });
  res.status(201).json(cycle);
};

export const getCycles = async (req: Request, res: Response) => {
  const cycles = await Cycle.find().sort({ startDate: -1 });
  res.json(cycles);
};

export const updateCycle = async (req: Request, res: Response) => {
  const cycle = await Cycle.findById(req.params.id);
  if (cycle) {
    cycle.name = req.body.name || cycle.name;
    cycle.startDate = req.body.startDate || cycle.startDate;
    cycle.endDate = req.body.endDate || cycle.endDate;
    cycle.isActive = req.body.isActive !== undefined ? req.body.isActive : cycle.isActive;
    cycle.status = req.body.status || cycle.status;
    
    await cycle.save();
    res.json(cycle);
  } else {
    res.status(404).json({ message: "Cycle not found" });
  }
};
