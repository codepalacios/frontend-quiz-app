import prisma from "../src/db/client.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Getting current directory of file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seed = async () => {
  try {
    console.log("Initializing database seed...\n");

    // Read the data.json file
    const datapath = path.join(__dirname, "data.json");
    const rawData = fs.readFileSync(datapath, "utf-8");
    const data = JSON.parse(rawData);

    // Clean existing data in database
    console.log("Cleaning existing data...");
    await prisma.question.deleteMany();
    await prisma.quiz.deleteMany();
    console.log("Cleaned data\n");

    // Insert the quizzes with their questions
    for (const quizData of data.quizzes) {
      console.log(`Creating a quiz: ${quizData.title}`);

      const quiz = await prisma.quiz.create({
        data: {
          title: quizData.title,
          questions: {
            create: quizData.questions.map((q, index) => ({
              question: q.question,
              options: q.options,
              answer: q.answer,
              order: index + 1,
            })),
          },
        },
        include: {
          questions: true,
        },
      });

      console.log(
        `${quiz.title} quiz created with ${quiz.questions.length} questions`
      );
    }

    console.log("Seed successfully completed!");
  } catch (error) {
    console.error("Error during seeding: ", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

seed();
