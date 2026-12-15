import {
  type Response,
  type Request,
  type NextFunction,
  Router,
} from "express";
import * as urlDb from "../db/PGWrapper.js";
import * as rc from "../cache/redis.js";
import { decodeBase64UrlToUrl } from "../helpers/base64urlencoding.js";

const shortenRouter = Router();

//*==== GET (by url_origin) ====*

shortenRouter.get(
  "/:url_origin_b64",
  async (req: Request, res: Response, next: NextFunction) => {
    const url_origin_b64 = req.params.url_origin_b64;
    if (typeof url_origin_b64 !== "string") {
      return res.status(400).json({ error: "Missing or invalid parameter" });
    }

    try {
      const url_origin = decodeBase64UrlToUrl(url_origin_b64);

      const cachedUrlShort = await rc.getCachedUrl(url_origin);
      if (cachedUrlShort) {
        return res.status(200).json({ cachedUrlShort });
      }

      const entry = await urlDb.fetch_all(url_origin);
      if (!entry) {
        return res.status(404).json({ error: "Short URL not found" });
      }

      await rc.setCachedUrl(url_origin, entry.url_short);
      return res.status(200).json(entry);
    } catch (err) {
      next(err);
    }
  },
);

//*==== POST (create by generate) ====*

shortenRouter.post(
  "/create",
  async (req: Request, res: Response, next: NextFunction) => {
    const url_origin = new URL(req.body.url_origin as string).toString();
    if (typeof url_origin !== "string") {
      return res.status(400).json({ error: "Missing or invalid parameter" });
    } else {
      try {
        res.status(200).json(await urlDb.create_url_short(url_origin));
      } catch (err) {
        next(err);
      }
    }
  },
);

//*==== PATCH (update by url_origin) ====*

shortenRouter.patch("/", async (req: Request, res: Response) => {
  const url_origin = req.body.url_origin as string;
  const url_new = req.body.url_new as string;

  res.status(200).json(await urlDb.update_url(url_origin, url_new));
});

//*==== DELETE (by url_origin) ====*

shortenRouter.delete("/", async (req: Request, res: Response) => {
  const url_origin = req.params.url_origin as string;

  res.status(200).json(await urlDb.delete_url(url_origin));
});

export default shortenRouter;
