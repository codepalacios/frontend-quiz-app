import { Router } from "express";
import {
  getAllQuizzes as getAllQuizzesController,
  getQuizById as getQuizByIdController,
} from "./../controllers/quizzes.controller.js";

const router = Router();

router.get("/", getAllQuizzesController);
router.get("/:id", getQuizByIdController);

export default router;
