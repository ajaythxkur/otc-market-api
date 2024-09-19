import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { Network } from "../models/network.models";
import _ from "lodash"
import { ExToken } from "../models/exToken.models";
import { getAptosPrice, getMovementPrice, getSolanaTokenPrices } from "../scheduler/exTokenPrices";
class ExTokenController {
    static async add(req: Request, res: Response) {
        try {
            const body = req.body;
            const exists = await Network.findById(body.network);
            if(!exists){
                throw new Error("Incorrect network id")
            }
            const token = new ExToken(req.body);
            await token.save();
            if(exists.name === "Solana"){
                await getSolanaTokenPrices();
            }
            if(exists.name === "Aptos"){
                await getAptosPrice();
            }
            if(exists.name === "Movement"){
                await getMovementPrice();
            }
            res.json({ message: "Ex Token added successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const body = req.body;

            const token = await ExToken.findById(id);
            if(!token){
                throw new Error("Incorrect ex token id")
            }
            await ExToken.findByIdAndUpdate(id, body);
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
            const config = await ExToken.find(condition);
            res.json({ message: "All ex token fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const config = await ExToken.findOne({ _id: id });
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
            const exToken = await ExToken.findOne({ tokenAddress });
            res.json({ message: "Ex token fetched successfully", data: exToken })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default ExTokenController;
