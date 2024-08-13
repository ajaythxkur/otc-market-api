import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { Wallet } from "../models/wallet.models"
import { User } from "../models/user.models"
import { LegendPoints } from "../models/legendPoints.models"
import { Schema } from "mongoose";
class QuestController {
    static async claim8hrPoints(req: Request, res: Response) {
        try {
            const address = req.params.address;
            let network = req.query.network;
            if (!network) {
                throw new Error("Network not defined")
            }
            const wallet = await Wallet.findOne({ address });
            let userId: Schema.Types.ObjectId | null = null;
            if (!wallet) {
                const user = new User();
                await user.save();
                let wallet = new Wallet({ address, user: user.id, network });
                await wallet.save();
                userId = user.id
            } else {
                userId = wallet.user;
            };
            if (!userId) {
                throw new Error("Something went wrong")
            };
            const lp = await LegendPoints.findOne({
                userId
            });
            if (!lp) {
                const newLp = new LegendPoints({ userId, points: 8, lastClaimTimestamp: Date.now() });
                await newLp.save();
            } else {
                if (lp.lastClaimTimestamp && (lp.lastClaimTimestamp + (8 * 60 * 60)) <= Date.now()) {
                    throw new Error("Claim not available yet")
                } else {
                    lp.points = lp.points + 8;
                    lp.lastClaimTimestamp = Date.now();
                    await lp.save();
                }
            }
            res.json({ message: "Claim done" })

        } catch (error:any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
    static async getLp(req: Request, res: Response){
        try {
            const address = req.params.address;
            let wallet = await Wallet.findOne({ address });
            if(!wallet){
                return res.json({ data: null })
            }
            let lp = await LegendPoints.findOne({ userId: wallet.user }, "_id userId points lastClaimTimestamp");
            res.json({ data: lp })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}
export default QuestController;