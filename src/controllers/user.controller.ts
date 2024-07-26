import { Request, Response } from "express";
import { Wallet } from "../models/wallet.models";
import { StatusCodes } from "http-status-codes";
class UserController{
    static async linkWallet(req: Request, res: Response) {
        try {
            const body = req.body;
            const addressExists = await Wallet.findOne({ address: body.primaryAddress });
            const secondaryExists = await Wallet.findOne({ address: body.secondaryAddress });

            // // const config = await Config.findOne({ _id: id }, "feeWallet feeSettle feeCancel onChainId txHash network").populate("network", "name rpcUrl explorerUrl iconUrl");
            // // if(!config){
            // //     throw new Error("Incorrect config id")
            // // }
            // res.json({ message: "User fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}
export default UserController;