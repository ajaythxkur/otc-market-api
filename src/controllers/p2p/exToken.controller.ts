import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { P2pNetwork } from "../../models/p2p-networks.models";
import _ from "lodash"
import { P2pExToken } from "../../models/p2p-exToken.models";
class P2pExTokenController {
    static async add(req: Request, res: Response) {
        try {
            const body = req.body;
            const exists = await P2pNetwork.findById(body.network);
            if(!exists){
                throw new Error("Incorrect network id")
            }
            const token = new P2pExToken(req.body);
            await token.save();
            res.json({ message: "Ex Token added successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const body = req.body;

            const token = await P2pExToken.findById(id);
            if(!token){
                throw new Error("Incorrect ex token id")
            }
            await P2pExToken.findByIdAndUpdate(id, body);
            res.json({ message: "Ex token updated successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const { network } = req.query;
            const condition: { [key: string]: any } = {};
            if(network){
                condition.network = network;
            }
            const config = await P2pExToken.find(condition);
            res.json({ message: "All ex token fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const config = await P2pExToken.findOne({ _id: id });
            if(!config){
                throw new Error("Incorrect ex token id")
            }
            res.json({ message: "Ex token fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getByAddress(req: Request, res: Response) {
        try {
            const tokenAddress = req.params.address;
            const exToken = await P2pExToken.findOne({ tokenAddress });
            res.json({ message: "Ex token fetched successfully", data: exToken })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default P2pExTokenController;
