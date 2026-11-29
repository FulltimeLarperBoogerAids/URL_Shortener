import express from "express";
import shortenRouter from "./routes/shorten.js";

const app = express();
const Port = 8000;

app.use(express.json());
app.use("/shorten", shortenRouter);
app.listen(Port, () =>
  console.log(`Server running on http://localhost:${Port}`),
);
