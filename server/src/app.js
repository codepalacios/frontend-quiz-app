import express from 'express'

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send("Frontend Mentor Frontend Quiz app challenge / API");
})

export default app;