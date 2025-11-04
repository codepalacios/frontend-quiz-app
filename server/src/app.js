import express from "express";
import router from "./routers/index.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Frontend Mentor Frontend Quiz app challenge / API");
});

app.use("/api/v1", router);

export default app;
