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
    const quizId = parseInt(req.params.id);

    if(isNaN(quizId) || quizId < 1 || quizId > 4) {
      return res.status(400).json({ error: "Invalid quiz" });
    }

    const quiz = await getQuizByIdService(quizId);

    if (!quiz) {
      return res.status(404).json({ error: "Quiz not found" });
    }

    res.json(quiz);
  } catch (error) {
    next(error);
  }
};
