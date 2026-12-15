//*===== Lib Imports ======*

import express from "express";
import shortenRouter from "./routes/shorten.js";
import { connectRedis, disconnectRedis } from "./cache/index.js";
import redirectRouter from "./routes/redirect.js";

//*====== Express Configs ======*

const app = express();
const Port = 8000;

//*==== TEST ====*

console.log("DATABASE_URL seen by app:", process.env.DATABASE_URL);

//*====== Redis Cache Setup ======*

connectRedis();

//*====== Express Logic ======*

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/shorten", shortenRouter);
app.use("/redirect", redirectRouter);

app.listen(Port, () =>
  console.log(`Server running on http://localhost:${Port}`),
);
