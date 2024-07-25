import { Request, Response } from "express";
import { Token } from "../models/token.models";
import { StatusCodes } from "http-status-codes";
class TokenController {
    static async add(req: Request, res: Response) {
        try {
            const body = req.body;
            const token = new Token({ ...body, initialHash: body.hash });
            await token.save();
            res.json({ message: "Token added successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const body = req.body;
            await Token.findByIdAndUpdate({ id }, body);
            res.json({ message: "Token updated successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const token = await Token.find();
            res.json({ message: "All tokens fetched successfully", data: token })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const token = await Token.findOne({ $where: id });
            res.json({ message: "Config fetched successfully", data: token })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default TokenController