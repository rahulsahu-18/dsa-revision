
import { Router } from "express";
import { allTodayProblem, complitedProblem, markAsComplite, moveToNextDay, setProblem } from "../controller/problemController.js";


const router:Router = Router();

router.get("/today", allTodayProblem);
router.post("/", setProblem);
router.patch("/:id/complete", markAsComplite);
router.patch("/:id/next-day", moveToNextDay);
router.get("/completed", complitedProblem);

export default router;

