import { Router } from "express";
import quizzesRouter from "./quizzes.router.js";

const router = Router();

router.use("/quizzes", quizzesRouter);

export default router;
