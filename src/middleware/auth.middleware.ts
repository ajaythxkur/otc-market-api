import { Request, Response, NextFunction } from "express";
import { JWT_SECRET } from "../utils/env";
import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
export default function AuthMiddleware(req: Request, res: Response, next: NextFunction) {
    const token = req.headers["authorization"]?.split(" ")[1] || "";
    try {
       jwt.verify(token, JWT_SECRET);
    } catch (error) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" }) 
    }
    next();
}