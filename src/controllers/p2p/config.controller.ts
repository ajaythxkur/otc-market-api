import { Request, Response } from "express";
import { P2pConfig } from "../../models/p2p-config.models";
import { StatusCodes } from "http-status-codes";
import { P2pNetwork } from "../../models/p2p-networks.models";
import _ from "lodash"
import { AptosP2p } from "../../lib/p2p/aptos";
class P2pConfigController {
    static async add(req: Request, res: Response) {
        try {
            const body = req.body;
            const network = await P2pNetwork.findById(body.network);
            if(!network){
                throw new Error("Incorrect network id")
            }
            const data = {
                feeWallet: body.feeWallet,
                feeSettle: body.feeSettle,
                feeCancel: body.feeCancel
            }
            let confirmation;
            if(network.name === "Aptos" || network.name === "Movement"){
                const aptos = new AptosP2p(network)
                confirmation = await aptos.createConfig(data.feeWallet, data.feeSettle, data.feeCancel);
            }
            if(!confirmation){
                throw new Error("Nothing to add")
            }
            if(!confirmation.done){
                throw new Error(confirmation.error)
            }
            Object.assign(data, { network: network.id, ...confirmation.data });
            const config = new P2pConfig(data);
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

            const config = await P2pConfig.findById(id);
            if(!config){
                throw new Error("Incorrect config id")
            }
            const network = await P2pNetwork.findById(config.network);
            if(!network){
                throw new Error("Incorrect network id in config")
            }
            let confirmation;
            if(network.name === "Aptos" || network.name === "Movement"){
                const aptos = new AptosP2p(network)
                confirmation = await aptos.updateConfig(body.feeWallet, body.feeSettle, body.feeCancel);
            }
            if(!confirmation){
                throw new Error("Nothing to update")
            }
            if(!confirmation.done){
                throw new Error(confirmation.error)
            }
            await P2pConfig.findByIdAndUpdate(id, confirmation.data);
            res.json({ message: "P2pConfig updated successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const config = await P2pConfig.find();
            res.json({ message: "All config fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const config = await P2pConfig.findOne({ _id: id });
            if(!config){
                throw new Error("Incorrect config id")
            }
            res.json({ message: "P2pConfig fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default P2pConfigController;