import { Request, Response } from "express";
import { Config } from "../models/config.models";
import { StatusCodes } from "http-status-codes";
import { Network } from "../models/network.models";
import _ from "lodash"
import { AptosPremarket } from "../lib/aptos";
import { AnchorPremarket } from "../lib/program";
class ConfigController {
    static async add(req: Request, res: Response) {
        try {
            const body = req.body;
            const network = await Network.findById(body.network);
            if(!network){
                throw new Error("Incorrect network id")
            }
            const data = {
                feeWallet: body.feeWallet,
                feeSettle: body.feeSettle,
                feeCancel: body.feeCancel
            }
            let confirmation;
            if(network.name === "Solana"){
                const solana = new AnchorPremarket(network.rpcUrl);
                confirmation = await solana.createConfig(data.feeWallet, data.feeSettle, data.feeCancel);
            }
            if(network.name === "Aptos" || network.name === "Movement"){
                const aptos = new AptosPremarket(network)
                confirmation = await aptos.createConfig(data.feeWallet, data.feeSettle, data.feeCancel);
            }
            if(!confirmation){
                throw new Error("Nothing to add")
            }
            if(!confirmation.done){
                throw new Error(confirmation.error)
            }
            Object.assign(data, { network: network.id, ...confirmation.data });
            const config = new Config(data);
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

            const config = await Config.findById(id);
            if(!config){
                throw new Error("Incorrect config id")
            }
            const network = await Network.findById(config.network);
            if(!network){
                throw new Error("Incorrect network id in config")
            }
            let confirmation;
            if(network.name === "Solana"){
                const solana = new AnchorPremarket(network.rpcUrl);
                confirmation = await solana.updateConfig(body.feeWallet, body.feeSettle, body.feeCancel);
            }
            if(network.name === "Aptos" || network.name === "Movement"){
                const aptos = new AptosPremarket(network)
                confirmation = await aptos.updateConfig(body.feeWallet, body.feeSettle, body.feeCancel);
            }
            if(!confirmation){
                throw new Error("Nothing to update")
            }
            if(!confirmation.done){
                throw new Error(confirmation.error)
            }
            await Config.findByIdAndUpdate(id, confirmation.data);
            res.json({ message: "Config updated successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const config = await Config.find();
            res.json({ message: "All config fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const config = await Config.findOne({ _id: id });
            if(!config){
                throw new Error("Incorrect config id")
            }
            res.json({ message: "Config fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default ConfigController;