
import { NextFunction, Request, Response } from "express";

type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<void>;


const cacheAsync = (fn: AsyncHandler) =>
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            await fn(req, res, next);
        } catch (err: any) {
            res.json({
                status: "error",
                message: err?.message
            });
        }
    };


export default cacheAsync;