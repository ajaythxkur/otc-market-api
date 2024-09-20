import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { ADMIN_SECRET } from "../utils/env";
export default function AdminMiddleware(req: Request, res: Response, next: NextFunction) {
    const adminSecret = req.headers["x-admin-secret"];
    
    if(!ADMIN_SECRET || adminSecret !== ADMIN_SECRET){
       return res.status(StatusCodes.UNAUTHORIZED).json({ error: "Unauthorized", details: "You are not authorized to access this endpoint" })
    }
    next();
}