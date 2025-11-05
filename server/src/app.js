import express from "express";
import cors from "cors";
import router from "./routers/index.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Frontend Mentor Quiz API",
    version: "1.0.0",
    endpoints: {
      quizzes: "/api/v1/quizzes",
      quiz: "/api/v1/quizzes/:id",
    },
  });
});

app.use("/api/v1", router);

app.use(notFound);

app.use(errorHandler);

export default app;
