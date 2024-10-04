import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { P2pNetwork } from "../../models/p2p-networks.models";
class P2pNetworkController {
    static async addNetwork(req: Request, res: Response) {
        try {
            const body = req.body;
            const newNetwork = new P2pNetwork(body);
            await newNetwork.save();
            res.json({ message: "P2p Network added successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async updateNetwork(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const network = await P2pNetwork.findOne({ _id: id });
            if(!network){
                throw new Error("Incorrect p2p network id")
            }
            await P2pNetwork.findByIdAndUpdate(id, req.body);
            res.json({ message: "P2p Network updated successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const network = await P2pNetwork.find();
            res.json({ message: "All network fetched successfully", data: network })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const network = await P2pNetwork.findOne({ _id: id });
            if(!network){
                throw new Error("Incorrect network id")
            }
            res.json({ message: "Network fetched successfully", data: network })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAllNetwork(_req: Request, res: Response){
        try {
            const networks = await P2pNetwork.find({}, "_id name iconUrl rpcUrl explorerUrl chainId type");
            res.json({ data: networks })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default P2pNetworkController;