const API_URL = import.meta.env.VITE_API_URL;

export const getQuizzes = async () => {
  const res = await fetch(`${API_URL}/api/v1/quizzes`);

  let data = null;
  try {
    data = await res.json();
  } catch {
    throw new Error("Unexpected server response");
  }

  if (!res.ok) {
    throw new Error(data.error || "Error getting quizzes");
  }

  return data;
};

export const getQuiz = async (quizId) => {
  const res = await fetch(`${API_URL}/api/v1/quizzes/${quizId}`);

  let data = null;
  try {
    data = await res.json();
  } catch {
    throw new Error("Unexpected server response");
  }

  if (!res.ok) {
    throw new Error(data.error || "Error getting quiz");
  }

  return data;
};
