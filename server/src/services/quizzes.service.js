import prisma from "./../db/client.js";

export const getAllQuizzes = async () => {
  const allQuizzess = await prisma.quiz.findMany();
  return allQuizzess;
};

export const getQuizById = async (quizId) => {
  const quiz = await prisma.quiz.findUnique({
    where: {
      id: quizId,
    },
    include: {
      questions: true,
    },
  });

  return quiz;
};
