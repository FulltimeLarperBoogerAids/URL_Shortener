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

shortenRouter.patch("/", async (req:Request, res: Response)=>{
  const { url_origin, url_new } = req.body;

  res.status(200).json(await urlDb.update_url(url_origin, url_new));

});

shortenRouter.delete("/", async (req:Request, res: Response)=>{
  const { url_origin} = req.body;

  res.status(200).json(await urlDb.delete_url(url_origin));

});;

export default shortenRouter;
