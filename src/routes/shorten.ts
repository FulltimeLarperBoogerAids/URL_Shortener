import express, {type Response, type Request, Router} from "express";

const shortenRouter = Router();

shortenRouter.get("/",(req: Request, res: Response) => {

    res.status(200).json({
        //SELECT id, url_origin, url_short, created_at, updated_at FROM url_table 
    })

});

shortenRouter.get("/:id",(req: Request, res: Response) => {

    res.status(200).json({
        //SELECT id, url_origin, url_short, created_at, updated_at  FROM url_table WHERE id LIKE req.params.id;
    })

});


shortenRouter.post("/", (req: Request, res: Response)=>{
    const 


});

shortenRouter.patch;

shortenRouter.delete;


export default shortenRouter;