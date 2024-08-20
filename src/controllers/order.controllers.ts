import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { Offer } from "../models/offer.models";
import { Order } from "../models/order.models";
import { LegendPoints } from "../models/legendPoints.models";
import { Wallet } from "../models/wallet.models";
import { User } from "../models/user.models";
import { Schema } from "mongoose";

async function giveLegendsPoints(points: number, buyer: string, seller: string, network: Schema.Types.ObjectId){
    let buyerWallet = await Wallet.findOne({ address: buyer });
    let sellerWallet = await Wallet.findOne({ address: seller });
    if(!buyerWallet){
        console.log("inside buyer wallet")
        const user = new User();
        await user.save();
        const wallet = new Wallet({ user: user.id, address: buyer, network });
        await wallet.save();
        const lp = new LegendPoints({ userId: user.id, points });
        await lp.save()
    }else{
        console.log("inside exists buyer wallet")
        let user = await User.findById(buyerWallet.user);
        let lp = await LegendPoints.findOne({ userId: user?.id });
        if(!lp){
            const newLp = new LegendPoints({ userId: user?.id, points });
            await newLp.save();
        }else{
            lp.points = lp.points + points;
            await lp.save();
        }
    }
    if(!sellerWallet){
        console.log("inside seller wallet")
        const user = new User();
        await user.save();
        const wallet = new Wallet({ userId: user.id, address: buyer, network });
        await wallet.save();
        const lp = new LegendPoints({ userId: user.id, points });
        await lp.save()
    }else{
        console.log("inside exists seller wallet")

        let user = await User.findById(sellerWallet.user);
        let lp = await LegendPoints.findOne({ userId: user?.id });
        if(!lp){
            const newLp = new LegendPoints({ userId: user?.id, points });
            await newLp.save();
        }else{
            lp.points = lp.points + points;
            await lp.save();
        }
    }
}
class OrderController {
    static async add(req: Request, res: Response){
        try{
            const body = req.body;
            const offer = await Offer.findById(body.offer);
            if(!offer){
                throw new Error("Incorrect offer id")
            };
            let newFilledAmount = offer.filledAmount + body.amount;
            if(newFilledAmount === offer.amount){
                offer.status = "filled"
            }
            offer.filledAmount = newFilledAmount;
            await offer.save();
            const order = new Order({...body, token: offer.token});
            await order.save();
            let points = Math.round(offer.usdtPrice * order.amount);
            await giveLegendsPoints(points, body.buyer, body.seller, offer.network);
            res.json({ message: "Order created successfully" })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async settle(req: Request, res: Response){
        try{
            const id = req.params.id;
            const order = await Order.findById(id);
            if(!order){
                throw new Error("Incorrect order id")
            };
            order.status = "settled";
            await order.save();
            res.json({ message: "Order settled successfully" })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async claim(req: Request, res: Response){
        try{
            const id = req.params.id;
            const order = await Order.findById(id);
            if(!order){
                throw new Error("Incorrect order id")
            };
            order.status = "claimed";
            await order.save();
            res.json({ message: "Order claimed successfully" })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async cancel(req: Request, res: Response){
        try{
            const id = req.params.id;
            const order = await Order.findById(id);
            if(!order){
                throw new Error("Incorrect order id")
            };
            order.status = "cancelled";
            await order.save();
            res.json({ message: "Order cancelled successfully" })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response){
        try{
           const orders = await Order.find();
           res.json({ message: "All offers fetched successfully", data: orders })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response){
        try{
            const id = req.params.id;
            const order = await Order.findById(id).populate("offer");
            if(!order){
                throw new Error("Incorrect order id")
            };
            res.json({ message: "Order fetched successfully", data: order })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getTokenOrder(req: Request, res: Response) {
        try{
            const { token } = req.query;
            const orders = await Order.find({ token }, "_id token buyer seller amount orderType txHash createdAt").populate({
                path: "offer",
                model: "Offer",
                select: "_id usdtPrice exTokenPrice exToken",
                populate: {
                  path: "exToken",
                  model: "ExToken",
                  select: "_id symbol iconUrl"
                }
              })
            res.json({ data: orders })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getOrderByOffer(req: Request, res: Response){
        try{
            const offer = req.params.offer;
            const orders = await Order.find({ offer }, "_id token buyer seller amount orderType txHash createdAt status onChainId")
            res.json({ data: orders })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default OrderController;