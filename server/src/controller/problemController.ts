
import { Request, Response } from "express";
import mongoose from "mongoose";
import problemModel from "../model/probleModel.js";
import { getNextReviewDate } from "../utils/date.js";

const intervals = [1, 7, 15, 30, 60];

export const allTodayProblem = async (req: Request, res: Response) => {
  try {
    const today = getNextReviewDate(0);

    const problems = await problemModel.find({
      nextReviewAt: { $lte: today },
      status: "active",
    });

    return res.status(200).json({
      success: true,
      count: problems.length,
      data: problems,
    });
  } catch (error) {
    console.error("Error fetching today's problems:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch today's problems",
    });
  }
};

export const setProblem = async (req: Request, res: Response) => {
  try {
    const { title, link }: { title: string; link: string } = req.body;

    if (!title?.trim() || !link?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title and link are required",
      });
    }

    const problem = await problemModel.create({
      title,
      link,
      revisionStage: 0,
      status: "active",
      nextReviewAt: getNextReviewDate(intervals[0]),
    });

    return res.status(201).json({
      success: true,
      message: "Problem added successfully",
      data: problem,
    });
  } catch (error) {
    console.error("Error creating problem:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create problem",
    });
  }
};

// Mark problem as reviewed and schedule next revision
export const markAsComplite = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid problem ID",
      });
    }

    const problem = await problemModel.findById(id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    if (problem.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "Problem is already completed",
      });
    }

    const nextStage = problem.revisionStage + 1;

    if (nextStage >= intervals.length) {
      problem.status = "completed";
      await problem.save();

      return res.status(200).json({
        success: true,
        message: "Problem completed successfully",
        data: problem,
      });
    }

    problem.revisionStage = nextStage;
    problem.nextReviewAt = getNextReviewDate(intervals[nextStage]);

    await problem.save();

    return res.status(200).json({
      success: true,
      message: "Problem marked as reviewed",
      data: problem,
    });
  } catch (error) {
    console.error("Error marking problem as complete:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update problem",
    });
  }
};

export const moveToNextDay = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid problem ID",
      });
    }

    const problem = await problemModel.findById(id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    if (problem.status !== "active") {
      return res.status(400).json({
        success: false,
        message: "Only active problems can be rescheduled",
      });
    }

    problem.nextReviewAt = getNextReviewDate(1);
    await problem.save();

    return res.status(200).json({
      success: true,
      message: "Problem moved to next day",
      data: problem,
    });
  } catch (error) {
    console.error("Error moving problem:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to move problem",
    });
  }
};

export const complitedProblem = async (req: Request, res: Response) => {
  try {
    const problems = await problemModel
      .find({ status: "completed" })
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      count: problems.length,
      data: problems,
    });
  } catch (error) {
    console.error("Error fetching completed problems:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch completed problems",
    });
  }
};
