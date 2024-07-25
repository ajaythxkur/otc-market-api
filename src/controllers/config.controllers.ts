import { Request, Response } from "express";
import { Config } from "../models/config.models";
import { StatusCodes } from "http-status-codes";
import { Network } from "../models/network.models";
class ConfigController {
    static async add(req: Request, res: Response) {
        try {
            const body = req.body;
            const exists = await Network.findById(body.networkId);
            if(!exists){
                throw new Error("Network id not found")
            }
            const config = new Config(body);
            await config.save();
            res.json({ message: "Config added successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const body = req.body;
            await Config.findByIdAndUpdate(id, body);
            res.json({ message: "Config added successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const config = await Config.find().populate("networks");
            res.json({ message: "All config fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const config = await Config.findOne({ _id: id }).populate("networks");
            res.json({ message: "Config fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default ConfigController