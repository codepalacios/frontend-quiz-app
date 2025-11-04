import {
  getAllQuizzes as getAllQuizzesService,
  getQuizById as getQuizByIdService,
} from "./../services/quizzes.service.js";

export const getAllQuizzes = async (req, res, next) => {
  try {
    const quizzes = await getAllQuizzesService();
    res.json(quizzes);
  } catch (error) {
    next(error);
  }
};

export const getQuizById = async (req, res, next) => {
  try {
    const quiz = await getQuizByIdService(req.params.id);

    if (!quiz) {
      return res.status(404).json({ error: "Quiz not found" });
    }

    res.json(quiz);
  } catch (error) {
    next(error);
  }
};
