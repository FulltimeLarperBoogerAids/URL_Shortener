import { type Response, type Request, Router } from "express";
import * as urlDb from "../db/PGWrapper.js";

const shortenRouter = Router();

shortenRouter.get("/", async (req: Request, res: Response) => {
  const { url_origin } = req.body;

  res.status(200).json(await urlDb.fetch_all(url_origin));
});

shortenRouter.post("/create", async (req: Request, res: Response) => {
  const { url_origin } = req.body;
  res.status(200).json(await urlDb.create_url_short(url_origin));
});

shortenRouter.patch;

shortenRouter.delete;

export default shortenRouter;
