import { Request, Response } from "express";
import { Wallet } from "../models/wallet.models";
import { StatusCodes } from "http-status-codes";
import { User } from "../models/user.models";
class UserController{
    static async linkWallet(req: Request, res: Response) {
        try {
            const { primaryAddr, secAddr, primaryNetwork, secNetwork } = req.body;
            const secondaryAddressExists = await Wallet.findOne({ address: secAddr });
            if(secondaryAddressExists) {
                throw new Error("This address is already linked with an account")
            }
            const primaryAddressExist = await Wallet.findOne({ address: primaryAddr });
            let user;
            if(!primaryAddressExist){
                user = new User();
                await user.save();
                const primaryWallet = new Wallet({ address: primaryAddr, user: user._id, network: primaryNetwork });
                await primaryWallet.save();
            } else {
                user = await User.findOne({ _id: primaryAddressExist.user });
            }
            if(!user){
                throw new Error("Unable to create user account")
            }
            const secondaryWallet = new Wallet({ address: secAddr, user: user._id, network: secNetwork });
            await secondaryWallet.save();
            res.json({ message: "Wallets linked successfully", data: user });
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getUser(req: Request, res: Response) {
        try {
            const address = req.query.address;
            const wallet = await Wallet.findOne({ address });
            if(!wallet){
                throw new Error("Wallet not found")
            }
            const user = await User.findById(wallet.user);
            if(!user){
                throw new Error("User not found")
            }
            const wallets = await Wallet.find({ user: user.id });
            Object.assign(user, { wallets });
            res.json({ data: user })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}
export default UserController;