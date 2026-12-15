import {
  type Response,
  type Request,
  type NextFunction,
  Router,
} from "express";
import { url_origin_fetch } from "../db/PGWrapper.js";
import * as rc from "../cache/redis.js";

const redirectRouter = Router();

redirectRouter.get(
  "/:url_short",
  async (req: Request, res: Response, next: NextFunction) => {
    const url_short = req.params.url_short as string;

    try {
      const url_origin = await url_origin_fetch(url_short);
      if (!url_origin) {
        res.status(404).send("URL not found");
        return;
      }

      res.redirect(302, url_origin);
    } catch (err) {
      next(err);
    }
  },
);

export default redirectRouter;
